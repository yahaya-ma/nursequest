-- Disposable CI-only reviewer workflow fixture. Never run against production.
INSERT INTO public.user_roles(user_id,role) VALUES
  (:'editor_id'::uuid,'content_editor'),
  (:'reviewer_one_id'::uuid,'clinical_reviewer'),
  (:'reviewer_two_id'::uuid,'clinical_reviewer')
ON CONFLICT DO NOTHING;

-- Keep the reviewer fixture outside the canonical 12-level map. The import
-- recovery browser test calls ensure_foundations_quest_map() in the same DB.
INSERT INTO public.levels(
  region_id,slug,title,description,sort_order,difficulty,unlock_requirements,publication_status
)
SELECT r.id,'e2e-reviewer-workflow-level','E2E Reviewer Workflow Level',
       'Disposable draft level for isolated clinical review browser tests.',102,1,'{}'::jsonb,'draft'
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
    'e2e-one-reviewer-calculation','question',91,true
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
SELECT public.submit_content_for_review((SELECT id FROM reviewer_e2e_ids WHERE kind='version'));
RESET ROLE;

SELECT id AS reviewer_test_version_id
FROM public.content_versions
WHERE content_item_id=(SELECT id FROM public.content_items WHERE slug='e2e-two-reviewer-calculation');
