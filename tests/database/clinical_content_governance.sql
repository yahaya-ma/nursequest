\set ON_ERROR_STOP on

-- CI-only staff identities. Production role grants are owner-controlled.
INSERT INTO auth.users(id,email,email_confirmed_at,raw_user_meta_data) VALUES
('00000000-0000-4000-8000-000000000002','editor@nursequest.test',now(),'{"display_name":"CI Content Editor"}'),
('00000000-0000-4000-8000-000000000003','reviewer-one@nursequest.test',now(),'{"display_name":"CI Reviewer One"}'),
('00000000-0000-4000-8000-000000000004','reviewer-two@nursequest.test',now(),'{"display_name":"CI Reviewer Two"}'),
('00000000-0000-4000-8000-000000000005','publisher@nursequest.test',now(),'{"display_name":"CI Publisher"}')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.user_roles(user_id,role) VALUES
('00000000-0000-4000-8000-000000000002','content_editor'),
('00000000-0000-4000-8000-000000000002','clinical_reviewer'),
('00000000-0000-4000-8000-000000000003','clinical_reviewer'),
('00000000-0000-4000-8000-000000000004','clinical_reviewer'),
('00000000-0000-4000-8000-000000000005','publisher')
ON CONFLICT DO NOTHING;

CREATE TEMP TABLE ci_content_workflow_ids(kind text primary key,id uuid not null);
GRANT ALL ON ci_content_workflow_ids TO authenticated;

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',false);

INSERT INTO ci_content_workflow_ids VALUES(
  'quest',
  public.create_content_quest(
    (SELECT id FROM public.levels WHERE slug='temperature-and-pulse'),
    'ci-clinical-governance-quest','Clinical governance fixture',
    'CI-only draft quest used to verify the clinical content lifecycle.',
    'practice',1,
    ARRAY[(SELECT id FROM public.learning_topics WHERE slug='ci-foundations-topic')]
  )
);

INSERT INTO ci_content_workflow_ids VALUES(
  'mcq_item',
  public.create_content_item((SELECT id FROM ci_content_workflow_ids WHERE kind='quest'),
    'ci-governance-mcq','question',1,true)
);
INSERT INTO ci_content_workflow_ids VALUES(
  'calculation_item',
  public.create_content_item((SELECT id FROM ci_content_workflow_ids WHERE kind='quest'),
    'ci-governance-calculation','question',2,true)
);
INSERT INTO ci_content_workflow_ids VALUES(
  'lesson_item',
  public.create_content_item((SELECT id FROM ci_content_workflow_ids WHERE kind='quest'),
    'ci-governance-lesson','lesson',3,false)
);

INSERT INTO ci_content_workflow_ids VALUES(
  'reference',
  public.create_clinical_reference(
    'CI Nursing Safety Guideline','CI Standards Organization','Test jurisdiction',
    'https://example.org/ci-nursing-safety-guideline',date '2025-01-01',date '2026-01-01',
    'Fixture reference only; not clinical teaching content.'
  )
);

INSERT INTO ci_content_workflow_ids VALUES(
  'mcq_version',
  public.create_content_version(
    (SELECT id FROM ci_content_workflow_ids WHERE kind='mcq_item'),
    '{"schema_version":1,"question_format":"mcq","prompt":"CI question prompt?","options":[{"id":"a","text":"Option A"},{"id":"b","text":"Option B"}],"explanation":"CI explanation"}'::jsonb,
    'CI fixture rationale for ordinary question review.',
    '{"answer":"a"}'::jsonb,'{}'::jsonb,'format-evaluators-v1',
    ARRAY[(SELECT id FROM ci_content_workflow_ids WHERE kind='reference')]
  )
);
INSERT INTO ci_content_workflow_ids VALUES(
  'calculation_version',
  public.create_content_version(
    (SELECT id FROM ci_content_workflow_ids WHERE kind='calculation_item'),
    '{"schema_version":1,"question_format":"calculation","prompt":"CI calculation prompt?","unit":"mL","unit_label":"mL","clinical_risk":"high"}'::jsonb,
    'CI fixture rationale for high-risk calculation review.',
    '{"answer":{"value":2,"unit":"mL"}}'::jsonb,'{"absolute_tolerance":0.1}'::jsonb,'format-evaluators-v1',
    ARRAY[(SELECT id FROM ci_content_workflow_ids WHERE kind='reference')]
  )
);
INSERT INTO ci_content_workflow_ids VALUES(
  'lesson_version',
  public.create_content_version(
    (SELECT id FROM ci_content_workflow_ids WHERE kind='lesson_item'),
    '{"schema_version":1,"title":"CI lesson fixture","body":"This is a test-only lesson body."}'::jsonb,
    'CI fixture rationale for lesson review.',
    null,'{}'::jsonb,null,
    ARRAY[(SELECT id FROM ci_content_workflow_ids WHERE kind='reference')]
  )
);

SELECT public.submit_content_for_review((SELECT id FROM ci_content_workflow_ids WHERE kind='mcq_version'));
SELECT public.submit_content_for_review((SELECT id FROM ci_content_workflow_ids WHERE kind='calculation_version'));
SELECT public.submit_content_for_review((SELECT id FROM ci_content_workflow_ids WHERE kind='lesson_version'));

-- Even an account with both roles cannot review content it authored.
DO $$
BEGIN
  BEGIN
    PERFORM public.record_content_review_decision(
      (SELECT id FROM ci_content_workflow_ids WHERE kind='mcq_version'),'approved','self review must fail'
    );
    RAISE EXCEPTION 'Expected author self-review to be rejected';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'Authors cannot review their own content' THEN RAISE; END IF;
  END;
  BEGIN
    PERFORM public.get_content_review_packet(
      (SELECT id FROM ci_content_workflow_ids WHERE kind='mcq_version')
    );
    RAISE EXCEPTION 'Expected author review packet access to be rejected';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'Authors cannot review their own content' THEN RAISE; END IF;
  END;
END;
$$;
RESET ROLE;

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000003',false);
SELECT public.record_content_review_decision(
  (SELECT id FROM ci_content_workflow_ids WHERE kind='mcq_version'),'approved','Ordinary question approved.'
);
SELECT public.record_content_review_decision(
  (SELECT id FROM ci_content_workflow_ids WHERE kind='calculation_version'),'approved','First independent calculation approval.'
);
SELECT public.record_content_review_decision(
  (SELECT id FROM ci_content_workflow_ids WHERE kind='lesson_version'),'approved','Lesson approved.'
);

DO $$
DECLARE packet jsonb;
BEGIN
  packet:=public.get_content_review_packet(
    (SELECT id FROM ci_content_workflow_ids WHERE kind='mcq_version')
  );
  IF packet->'answer_key' IS DISTINCT FROM '{"answer":"a"}'::jsonb
     OR jsonb_array_length(packet->'references')<>1
     OR packet->>'rationale' IS NULL
     OR (packet->>'required_independent_reviews')::integer<>1 THEN
    RAISE EXCEPTION 'Clinical review packet is incomplete or private answer key unavailable';
  END IF;
END;
$$;

-- One approval is insufficient for a medication/high-risk calculation.
RESET ROLE;
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000005',false);
DO $$
BEGIN
  BEGIN
    PERFORM public.publish_content_version((SELECT id FROM ci_content_workflow_ids WHERE kind='calculation_version'));
    RAISE EXCEPTION 'Expected high-risk publication to require two approvals';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'Only independently reviewed content can be published' THEN RAISE; END IF;
  END;
END;
$$;
RESET ROLE;

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000004',false);
SELECT public.record_content_review_decision(
  (SELECT id FROM ci_content_workflow_ids WHERE kind='calculation_version'),'approved','Second independent calculation approval.'
);
RESET ROLE;

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000005',false);
SELECT public.publish_content_version((SELECT id FROM ci_content_workflow_ids WHERE kind='mcq_version'));
SELECT public.publish_content_version((SELECT id FROM ci_content_workflow_ids WHERE kind='calculation_version'));
SELECT public.publish_content_version((SELECT id FROM ci_content_workflow_ids WHERE kind='lesson_version'));
SELECT public.publish_level_bundle((SELECT id FROM public.levels WHERE slug='temperature-and-pulse'));
RESET ROLE;

DO $$
DECLARE
  v_quest_status text;
  v_level_status text;
  v_minq_reviewers integer;
  v_calc_reviewers integer;
  v_published_versions integer;
BEGIN
  SELECT publication_status INTO v_quest_status
  FROM public.quests WHERE id=(SELECT id FROM ci_content_workflow_ids WHERE kind='quest');
  SELECT publication_status INTO v_level_status
  FROM public.levels WHERE slug='temperature-and-pulse';
  SELECT count(distinct reviewer_id) INTO v_minq_reviewers
  FROM public.content_review_decisions
  WHERE content_version_id=(SELECT id FROM ci_content_workflow_ids WHERE kind='mcq_version')
    AND decision='approved';
  SELECT count(distinct reviewer_id) INTO v_calc_reviewers
  FROM public.content_review_decisions
  WHERE content_version_id=(SELECT id FROM ci_content_workflow_ids WHERE kind='calculation_version')
    AND decision='approved';
  SELECT count(*) INTO v_published_versions
  FROM public.content_versions
  WHERE id IN (
    (SELECT id FROM ci_content_workflow_ids WHERE kind='mcq_version'),
    (SELECT id FROM ci_content_workflow_ids WHERE kind='calculation_version'),
    (SELECT id FROM ci_content_workflow_ids WHERE kind='lesson_version')
  ) AND status='published';

  IF v_quest_status<>'published' OR v_level_status<>'published'
     OR v_minq_reviewers<>1 OR v_calc_reviewers<>2 OR v_published_versions<>3 THEN
    RAISE EXCEPTION 'Clinical governance workflow failed: quest %, level %, ordinary approvals %, calculation approvals %, published versions %',
      v_quest_status,v_level_status,v_minq_reviewers,v_calc_reviewers,v_published_versions;
  END IF;

  IF has_table_privilege('authenticated','public.question_answer_keys','SELECT') THEN
    RAISE EXCEPTION 'Authenticated staff must not directly read answer keys';
  END IF;
  IF has_function_privilege('authenticated','public.content_required_review_count(uuid)','EXECUTE') THEN
    RAISE EXCEPTION 'Internal review-threshold helper must not be callable by clients';
  END IF;
END;
$$;
