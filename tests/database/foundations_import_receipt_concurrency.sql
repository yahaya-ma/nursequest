\set ON_ERROR_STOP on
-- Two independent PostgreSQL sessions race the exact same lesson import.
-- Runs only in disposable CI PostgreSQL; never target production.
CREATE EXTENSION IF NOT EXISTS dblink;

INSERT INTO auth.users(id,email,email_confirmed_at,raw_user_meta_data)
VALUES ('00000000-0000-4000-8000-000000000033','ci-import-concurrency-editor@nursequest.test',now(), '{"display_name":"CI Concurrency Editor"}')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.user_roles(user_id,role)
VALUES ('00000000-0000-4000-8000-000000000033','content_editor')
ON CONFLICT DO NOTHING;

DO $$
DECLARE
 refs jsonb := jsonb_build_array(jsonb_build_object(
  'key','CI_CONCURRENCY_REF','title','CI Concurrency Reference',
  'issuing_organization','CI Test Standards','jurisdiction','CI-only',
  'source_url','https://example.org/ci-import-concurrency-reference',
  'publication_date','2025','accessed_on','2026-12-12',
  'supports',jsonb_build_array('concurrent receipt test')
 ));
 lesson jsonb := jsonb_build_object(
  'slug','ci-receipt-concurrency-lesson','sort_order',51,'item_type','lesson','is_required',true,
  'content_json',jsonb_build_object('schema_version',1,'title','Concurrency lesson',
   'body','A disposable lesson used to prove concurrent exact-payload imports serialize.'),
  'rationale','Disposable concurrency test rationale.',
  'reference_keys',jsonb_build_array('CI_CONCURRENCY_REF')
 );
 conn text := 'host=localhost port=5432 dbname=nursequest user=postgres password=postgres';
 query text;
 v_lock_key bigint;
 r1 jsonb;
 r2 jsonb;
BEGIN
 PERFORM dblink_connect('receipt_race_a',conn);
 PERFORM dblink_connect('receipt_race_b',conn);
 PERFORM dblink_exec('receipt_race_a','SET ROLE authenticated');
 PERFORM dblink_exec('receipt_race_b','SET ROLE authenticated');
 PERFORM dblink_exec('receipt_race_a','SET request.jwt.claim.sub = ''00000000-0000-4000-8000-000000000033''');
 PERFORM dblink_exec('receipt_race_b','SET request.jwt.claim.sub = ''00000000-0000-4000-8000-000000000033''');

 query := format(
  'SELECT public.import_foundations_lesson_package(%L,%L,%L::jsonb,%L::jsonb)',
  'infection-prevention-control','hand-hygiene-and-ppe',refs::text,lesson::text
 );
 -- Hold the exact transaction-scoped lock key while both independent sessions
 -- start, guaranteeing both requests contend for the same idempotency key.
 v_lock_key := pg_catalog.hashtextextended(
  '00000000-0000-4000-8000-000000000033:lesson:'||md5(jsonb_build_object(
   'region_slug','infection-prevention-control','level_slug','hand-hygiene-and-ppe',
   'references',refs,'lesson',lesson
  )::text),0
 );
 PERFORM pg_catalog.pg_advisory_lock(v_lock_key);
 IF dblink_send_query('receipt_race_a',query) <> 1 THEN
  RAISE EXCEPTION 'Could not start first concurrent import request';
 END IF;
 IF dblink_send_query('receipt_race_b',query) <> 1 THEN
  PERFORM pg_catalog.pg_advisory_unlock(v_lock_key);
  RAISE EXCEPTION 'Could not start second concurrent import request';
 END IF;
 PERFORM pg_catalog.pg_sleep(1);
 PERFORM pg_catalog.pg_advisory_unlock(v_lock_key);

 SELECT result INTO r1 FROM dblink_get_result('receipt_race_a') AS t(result jsonb);
 SELECT result INTO r2 FROM dblink_get_result('receipt_race_b') AS t(result jsonb);

 IF r1->>'receipt_id' IS NULL OR r1->>'receipt_id' IS DISTINCT FROM r2->>'receipt_id' THEN
  RAISE EXCEPTION 'Concurrent exact-payload requests did not converge on one receipt: %, %',r1,r2;
 END IF;
 IF NOT (
  ((r1->>'replayed')::boolean = false AND (r2->>'replayed')::boolean = true)
  OR
  ((r2->>'replayed')::boolean = false AND (r1->>'replayed')::boolean = true)
 ) THEN
  RAISE EXCEPTION 'Expected exactly one fresh import and one replay; got %, %',r1,r2;
 END IF;
 IF r1->'items' IS DISTINCT FROM r2->'items' THEN
  RAISE EXCEPTION 'Concurrent requests returned different content item results';
 END IF;

 PERFORM dblink_disconnect('receipt_race_a');
 PERFORM dblink_disconnect('receipt_race_b');
END;
$$;

DO $$
DECLARE n integer;
BEGIN
 SELECT count(*) INTO n FROM public.foundation_import_receipts
 WHERE actor_id='00000000-0000-4000-8000-000000000033'
   AND import_kind='lesson'
   AND payload_hash=md5((
    jsonb_build_object(
     'region_slug','infection-prevention-control',
     'level_slug','hand-hygiene-and-ppe',
     'references',jsonb_build_array(jsonb_build_object(
      'key','CI_CONCURRENCY_REF','title','CI Concurrency Reference',
      'issuing_organization','CI Test Standards','jurisdiction','CI-only',
      'source_url','https://example.org/ci-import-concurrency-reference',
      'publication_date','2025','accessed_on','2026-12-12',
      'supports',jsonb_build_array('concurrent receipt test')
     )),
     'lesson',jsonb_build_object(
      'slug','ci-receipt-concurrency-lesson','sort_order',51,'item_type','lesson','is_required',true,
      'content_json',jsonb_build_object('schema_version',1,'title','Concurrency lesson',
       'body','A disposable lesson used to prove concurrent exact-payload imports serialize.'),
      'rationale','Disposable concurrency test rationale.',
      'reference_keys',jsonb_build_array('CI_CONCURRENCY_REF')
     )
    )::text
   ));
 IF n<>1 THEN RAISE EXCEPTION 'Expected exactly one receipt after concurrent race; found %',n; END IF;

 SELECT count(*) INTO n FROM public.content_items WHERE slug='ci-receipt-concurrency-lesson';
 IF n<>1 THEN RAISE EXCEPTION 'Concurrent race created % lesson content items, expected one',n; END IF;
 SELECT count(*) INTO n FROM public.content_versions cv
 JOIN public.content_items ci ON ci.id=cv.content_item_id
 WHERE ci.slug='ci-receipt-concurrency-lesson';
 IF n<>1 THEN RAISE EXCEPTION 'Concurrent race created % content versions, expected one',n; END IF;
END;
$$;
