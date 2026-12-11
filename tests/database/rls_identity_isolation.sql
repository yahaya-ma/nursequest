-- Database-level two-identity RLS regression test.
-- This exercises authenticated role + JWT subject claims in PostgreSQL.
-- It is not a substitute for a live Supabase REST/API test with real Auth tokens.
\\set ON_ERROR_STOP on

insert into auth.users(id,email,raw_user_meta_data)
values
 ('00000000-0000-4000-8000-000000000011','learner-a@nursequest-ci.invalid','{"display_name":"Learner A"}'::jsonb),
 ('00000000-0000-4000-8000-000000000012','learner-b@nursequest-ci.invalid','{"display_name":"Learner B"}'::jsonb);

insert into public.reward_ledger(user_id,currency,amount,event_type,source_type,source_id,idempotency_key)
values
 ('00000000-0000-4000-8000-000000000011','xp',7,'ci_test','ci','identity-a','ci-identity-a'),
 ('00000000-0000-4000-8000-000000000012','xp',9,'ci_test','ci','identity-b','ci-identity-b');

do $$
begin
  if has_table_privilege('authenticated','public.question_answer_keys','SELECT') then
    raise exception 'Authenticated role must not SELECT private answer keys';
  end if;
  if has_table_privilege('authenticated','public.user_roles','SELECT') then
    raise exception 'Authenticated role must not SELECT staff role grants';
  end if;
  if has_table_privilege('authenticated','public.reward_ledger','INSERT') then
    raise exception 'Authenticated role must not INSERT reward ledger events directly';
  end if;
end;
$$;

set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000011',false);

do $$
declare
  own_profiles integer;
  other_profiles integer;
  own_rewards integer;
  other_rewards integer;
  changed_rows integer;
begin
  select count(*) into own_profiles from public.profiles
  where id='00000000-0000-4000-8000-000000000011';
  select count(*) into other_profiles from public.profiles
  where id='00000000-0000-4000-8000-000000000012';
  select count(*) into own_rewards from public.reward_ledger
  where user_id='00000000-0000-4000-8000-000000000011';
  select count(*) into other_rewards from public.reward_ledger
  where user_id='00000000-0000-4000-8000-000000000012';

  if own_profiles<>1 or other_profiles<>0 or own_rewards<>1 or other_rewards<>0 then
    raise exception 'Learner A read isolation failed: own profiles %, other profiles %, own rewards %, other rewards %',
      own_profiles,other_profiles,own_rewards,other_rewards;
  end if;

  update public.profiles set display_name='Tampered by A'
  where id='00000000-0000-4000-8000-000000000012';
  get diagnostics changed_rows = row_count;
  if changed_rows<>0 then
    raise exception 'Learner A modified Learner B profile';
  end if;

  update public.profiles set display_name='Learner A Updated'
  where id='00000000-0000-4000-8000-000000000011';
  get diagnostics changed_rows = row_count;
  if changed_rows<>1 then
    raise exception 'Learner A could not update own profile';
  end if;
end;
$$;

select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000012',false);

do $$
declare
  own_profiles integer;
  other_profiles integer;
  own_rewards integer;
  other_rewards integer;
  changed_rows integer;
begin
  select count(*) into own_profiles from public.profiles
  where id='00000000-0000-4000-8000-000000000012';
  select count(*) into other_profiles from public.profiles
  where id='00000000-0000-4000-8000-000000000011';
  select count(*) into own_rewards from public.reward_ledger
  where user_id='00000000-0000-4000-8000-000000000012';
  select count(*) into other_rewards from public.reward_ledger
  where user_id='00000000-0000-4000-8000-000000000011';

  if own_profiles<>1 or other_profiles<>0 or own_rewards<>1 or other_rewards<>0 then
    raise exception 'Learner B read isolation failed: own profiles %, other profiles %, own rewards %, other rewards %',
      own_profiles,other_profiles,own_rewards,other_rewards;
  end if;

  update public.profiles set display_name='Tampered by B'
  where id='00000000-0000-4000-8000-000000000011';
  get diagnostics changed_rows = row_count;
  if changed_rows<>0 then
    raise exception 'Learner B modified Learner A profile';
  end if;
end;
$$;

reset role;
