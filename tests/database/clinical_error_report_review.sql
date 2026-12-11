\set ON_ERROR_STOP on

insert into auth.users(id,email,email_confirmed_at,raw_user_meta_data)
values
 ('00000000-0000-4000-8000-000000000008','clinical-report-reporter@nursequest.test',now(),'{"display_name":"CI Reporter"}'),
 ('00000000-0000-4000-8000-000000000009','clinical-report-reviewer@nursequest.test',now(),'{"display_name":"CI Reviewer"}'),
 ('00000000-0000-4000-8000-000000000010','clinical-report-learner@nursequest.test',now(),'{"display_name":"CI Learner"}')
on conflict (id) do nothing;

insert into public.user_roles(user_id,role)
values ('00000000-0000-4000-8000-000000000009','clinical_reviewer')
on conflict do nothing;

create temp table ci_clinical_report_ids(kind text primary key,id uuid not null);
grant all on ci_clinical_report_ids to authenticated;

set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000008',false);
insert into public.clinical_error_reports(reporter_id,category,description,status)
values ('00000000-0000-4000-8000-000000000008','clinical_accuracy',
        'Synthetic CI report to test the reviewer workflow.','submitted')
returning id;

insert into ci_clinical_report_ids(kind,id)
select 'report',id from public.clinical_error_reports
where reporter_id='00000000-0000-4000-8000-000000000008'
  and description='Synthetic CI report to test the reviewer workflow.'
order by created_at desc limit 1;

-- A learner can submit and read their own report but cannot resolve it.
do $$
begin
  begin
    perform public.resolve_clinical_error_report(
      (select id from ci_clinical_report_ids where kind='report'),
      'resolved','Learner must not be able to resolve reports.'
    );
    raise exception 'Expected non-reviewer resolution to be rejected';
  exception when raise_exception then
    if sqlerrm not like '%Clinical reviewer role required%' then raise; end if;
  end;
  if (select count(*) from public.clinical_error_reports
      where id=(select id from ci_clinical_report_ids where kind='report'))<>1 then
    raise exception 'Reporter should be able to read their own report';
  end if;
end;
$$;

reset role;
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000009',false);

do $$
declare result jsonb; report_id uuid;
begin
  report_id:=(select id from ci_clinical_report_ids where kind='report');
  if (select count(*) from public.clinical_error_reports where id=report_id)<>1 then
    raise exception 'Clinical reviewer should be able to read the report queue';
  end if;

  result:=public.resolve_clinical_error_report(
    report_id,'under_review','Reviewer has started investigating the reported content issue.'
  );
  if result->>'status'<>'under_review' or result->>'closed'<>'false' then
    raise exception 'Under-review transition returned an unexpected result';
  end if;
  if not exists(select 1 from public.clinical_error_reports
                where id=report_id and status='under_review'
                  and reviewed_by='00000000-0000-4000-8000-000000000009'
                  and reviewed_at is not null and resolved_by is null and resolved_at is null) then
    raise exception 'Under-review audit metadata was not stored correctly';
  end if;

  result:=public.resolve_clinical_error_report(
    report_id,'resolved','The issue was verified and corrected in a reviewed content version.'
  );
  if result->>'status'<>'resolved' or result->>'closed'<>'true' then
    raise exception 'Resolved transition returned an unexpected result';
  end if;
  if not exists(select 1 from public.clinical_error_reports
                where id=report_id and status='resolved'
                  and reviewed_by='00000000-0000-4000-8000-000000000009'
                  and resolved_by='00000000-0000-4000-8000-000000000009'
                  and reviewed_at is not null and resolved_at is not null) then
    raise exception 'Resolution audit metadata was not stored correctly';
  end if;

  begin
    perform public.resolve_clinical_error_report(
      report_id,'under_review','Attempt to reopen a closed report.'
    );
    raise exception 'Expected closed report to remain closed';
  exception when raise_exception then
    if sqlerrm not like '%cannot be reopened%' then raise; end if;
  end;
end;
$$;

reset role;

do $$
begin
  if has_function_privilege('anon','public.resolve_clinical_error_report(uuid,text,text)','EXECUTE') then
    raise exception 'Anonymous users must not execute the report resolution function';
  end if;
  if not has_function_privilege('authenticated','public.resolve_clinical_error_report(uuid,text,text)','EXECUTE') then
    raise exception 'Authenticated users should execute the role-checked report resolution function';
  end if;
  if has_table_privilege('authenticated','public.clinical_error_reports','UPDATE') then
    raise exception 'Authenticated users must not directly update clinical error reports';
  end if;
end;
$$;
