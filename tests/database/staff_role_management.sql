\set ON_ERROR_STOP on

-- The CI publisher identity is promoted to the first administrator.
INSERT INTO public.user_roles(user_id,role,granted_by)
VALUES(
  '00000000-0000-4000-8000-000000000005',
  'administrator',
  '00000000-0000-4000-8000-000000000005'
);

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000005',false);

DO $$
DECLARE staff_count integer;
BEGIN
  SELECT count(*) INTO staff_count FROM public.list_staff_roles();
  IF staff_count<5 THEN
    RAISE EXCEPTION 'Administrator staff listing did not return expected roles: %',staff_count;
  END IF;
END;
$$;

SELECT public.grant_staff_role('00000000-0000-4000-8000-000000000001','assessor');
SELECT public.grant_staff_role('00000000-0000-4000-8000-000000000002','administrator');

DO $$
BEGIN
  BEGIN
    PERFORM public.grant_staff_role('00000000-0000-4000-8000-000000000001','assessor');
    RAISE EXCEPTION 'Expected duplicate role grant to fail';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'User already has this active role' THEN RAISE; END IF;
  END;
END;
$$;

SELECT public.revoke_staff_role('00000000-0000-4000-8000-000000000002','administrator');
SELECT public.revoke_staff_role('00000000-0000-4000-8000-000000000001','assessor');

DO $$
BEGIN
  BEGIN
    PERFORM public.revoke_staff_role('00000000-0000-4000-8000-000000000005','administrator');
    RAISE EXCEPTION 'Expected final administrator protection to reject revocation';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'The final active administrator role cannot be revoked' THEN RAISE; END IF;
  END;
END;
$$;
RESET ROLE;

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',false);
DO $$
BEGIN
  BEGIN
    PERFORM public.grant_staff_role('00000000-0000-4000-8000-000000000001','publisher');
    RAISE EXCEPTION 'Expected non-admin role grant to fail';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'Administrator role required' THEN RAISE; END IF;
  END;
END;
$$;
RESET ROLE;

DO $$
BEGIN
  IF has_table_privilege('authenticated','public.user_roles','SELECT') THEN
    RAISE EXCEPTION 'Authenticated users must not directly read staff role records';
  END IF;
  IF has_function_privilege('anon','public.grant_staff_role(uuid,text)','EXECUTE') THEN
    RAISE EXCEPTION 'Anonymous users must not grant staff roles';
  END IF;
END;
$$;
