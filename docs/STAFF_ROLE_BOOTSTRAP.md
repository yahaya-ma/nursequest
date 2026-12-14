# NurseQuest staff access bootstrap

Staff permissions are stored in `public.user_roles`. Do not grant these roles from the client or expose the table directly.

## First administrator

The first administrator must be bootstrapped by the Supabase project owner in the Supabase SQL Editor. This is a one-time owner-level operation because no administrator exists yet to grant the first role.

1. Create the intended account through the normal NurseQuest signup flow.
2. Confirm the email address and sign in at least once.
3. In Supabase SQL Editor, identify the exact account:

```sql
select id, email
from auth.users
where email = 'YOUR_CONFIRMED_ACCOUNT_EMAIL';
```

4. Verify the returned account ID and insert the first administrator role:

```sql
insert into public.user_roles (user_id, role, granted_by)
select id, 'administrator', id
from auth.users
where email = 'YOUR_CONFIRMED_ACCOUNT_EMAIL'
  and email_confirmed_at is not null
  and not exists (
    select 1
    from public.user_roles
    where user_id = auth.users.id
      and role = 'administrator'
      and revoked_at is null
  );
```

Run this only as the project owner in the Supabase SQL Editor. Never place a service-role key in the browser, repository or environment exposed to the client.

## Assigning the team

After the first administrator is active, open **Content workbench → Staff access** and grant only the roles required:

| Role | Permission |
|---|---|
| Content editor | Create draft quests, items, versions and references; submit own drafts |
| Clinical reviewer | Inspect review packets and independently approve, request changes or reject |
| Publisher | Publish independently reviewed versions and complete level bundles |
| Assessor | Reserved for separately assessed practical/procedural competencies |
| Administrator | Manage staff roles and publish content |

A person must not review content they authored. Every content type requires one qualified independent clinical reviewer; medication, calculation and explicitly high/critical-risk content require relevant specialist competence and heightened scrutiny.

## Operational controls

- Keep at least one active administrator. The database prevents revoking the final administrator.
- Remove access promptly when a staff member leaves the project.
- Do not assign clinical reviewer or publisher roles merely for convenience. Verify the person's qualifications and delegated responsibilities first.
- CI role identities and fixture content are synthetic; they do not grant roles in the live Supabase project.
- The content workbench is not evidence of clinical competence. Human reviewers remain accountable for content accuracy and currency.
- No production roles are granted by migration 015. No live database migration has been applied by this workflow.
