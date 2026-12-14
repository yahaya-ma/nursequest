-- Disposable CI-only reviewer workflow fixture. Never run against production.
INSERT INTO public.user_roles(user_id,role) VALUES
  (:'editor_id'::uuid,'content_editor'),
  (:'reviewer_one_id'::uuid,'clinical_reviewer')
ON CONFLICT DO NOTHING;

-- These disposable staff identities are created for the staff workflow, not as
-- first-time learners. Complete onboarding in the fixture so browser tests
-- exercise review permissions rather than the unrelated onboarding wizard.
INSERT INTO public.profiles(id,display_name,pathway,onboarding_completed_at)
VALUES
  (:'editor_id'::uuid,'NurseQuest CI Editor','nursing_student',now()),
  (:'reviewer_one_id'::uuid,'NurseQuest CI Reviewer','nursing_student',now())
ON CONFLICT (id) DO UPDATE SET
  display_name=coalesce(public.profiles.display_name,excluded.display_name),
  pathway=coalesce(public.profiles.pathway,excluded.pathway),
  onboarding_completed_at=coalesce(public.profiles.onboarding_completed_at,excluded.onboarding_completed_at);

-- Use a disposable draft level outside the canonical 12-level map. The same
-- browser job also exercises package import, which validates the full map.
INSERT INTO public.levels(
  region_id,slug,title,description,sort_order,difficulty,unlock_requirements,publication_status
)
SELECT r.id,'e2e-reviewer-workflow-level','E2E Reviewer Workflow Level',
       'Disposable draft level for level-wide clinical review browser tests.',102,1,'{}'::jsonb,'draft'
FROM public.regions r WHERE r.slug='vital-signs-patient-assessment';

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub', :'editor_id', false);

CREATE TEMP TABLE reviewer_e2e_ids(kind text primary key,id uuid not null);
GRANT ALL ON reviewer_e2e_ids TO authenticated;

INSERT INTO reviewer_e2e_ids VALUES (
  'quest',
  public.create_content_quest(
    (SELECT id FROM public.levels WHERE slug='e2e-reviewer-workflow-level'),
    'e2e-reviewer-workflow','Reviewer workflow CI fixture',
    'Synthetic disposable quest for isolated reviewer browser tests.',
    'practice',91
  )
);
INSERT INTO reviewer_e2e_ids VALUES (
  'item',
  public.create_content_item(
    (SELECT id FROM reviewer_e2e_ids WHERE kind='quest'),
    'e2e-single-reviewer-calculation','question',91,true
  )
);
INSERT INTO reviewer_e2e_ids VALUES (
  'reference',
  public.create_clinical_reference(
    'Synthetic reviewer workflow reference','NurseQuest CI','Test only',
    'https://example.org/nursequest-reviewer-workflow',date '2025-01-01',date '2026-01-01',
    'Synthetic reference for disposable browser workflow tests only.'
  )
);
INSERT INTO reviewer_e2e_ids VALUES (
  'version',
  public.create_content_version(
    (SELECT id FROM reviewer_e2e_ids WHERE kind='item'),
    '{"schema_version":1,"question_format":"calculation","prompt":"Synthetic CI calculation: calculate the test volume.","unit":"mL","unit_label":"mL","clinical_risk":"high"}'::jsonb,
    'Synthetic test rationale. This is not clinical teaching content.',
    '{"answer":{"value":2,"unit":"mL"}}'::jsonb,
    '{"absolute_tolerance":0.1}'::jsonb,
    'format-evaluators-v1',
    ARRAY[(SELECT id FROM reviewer_e2e_ids WHERE kind='reference')]
  )
);
INSERT INTO reviewer_e2e_ids VALUES (
  'item_two',
  public.create_content_item(
    (SELECT id FROM reviewer_e2e_ids WHERE kind='quest'),
    'e2e-single-reviewer-mcq','question',92,true
  )
);
INSERT INTO reviewer_e2e_ids VALUES (
  'version_two',
  public.create_content_version(
    (SELECT id FROM reviewer_e2e_ids WHERE kind='item_two'),
    '{"schema_version":1,"question_format":"mcq","prompt":"Synthetic CI question two: choose the test option.","options":[{"id":"a","text":"Option A"},{"id":"b","text":"Option B"}],"clinical_risk":"high"}'::jsonb,
    'Synthetic test rationale for the second item. This is not clinical teaching content.',
    '{"answer":"a"}'::jsonb,
    '{"partial_credit":false}'::jsonb,
    'format-evaluators-v1',
    ARRAY[(SELECT id FROM reviewer_e2e_ids WHERE kind='reference')]
  )
);
SELECT public.submit_content_for_review((SELECT id FROM reviewer_e2e_ids WHERE kind='version'));
SELECT public.submit_content_for_review((SELECT id FROM reviewer_e2e_ids WHERE kind='version_two'));
RESET ROLE;

SELECT id AS reviewer_test_version_id
FROM public.content_versions
WHERE content_item_id=(SELECT id FROM public.content_items WHERE slug='e2e-single-reviewer-calculation');
