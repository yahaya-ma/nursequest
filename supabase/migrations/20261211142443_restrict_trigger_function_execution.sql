begin;

-- These functions are invoked by their attached database triggers, not by API callers.
-- Remove default PUBLIC execution and any direct client-role grants. Trigger/event-trigger
-- execution continues to be performed by PostgreSQL through the registered trigger objects.
do $$
begin
  if to_regprocedure('public.handle_new_user()') is not null then
    execute 'revoke all on function public.handle_new_user() from public, anon, authenticated';
  end if;

  if to_regprocedure('public.rls_auto_enable()') is not null then
    execute 'revoke all on function public.rls_auto_enable() from public, anon, authenticated';
  end if;
end;
$$;

commit;
