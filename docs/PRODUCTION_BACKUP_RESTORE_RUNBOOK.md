# NurseQuest production backup and restore runbook (zero-cost)

**Purpose:** Create a fresh, owner-controlled recovery export of the current NurseQuest Supabase Free project and verify a restore without changing production.  
**Target project:** NurseQuest, project ref `siuwpuftfvvsiwsyqzaf`.  
**Budget:** $0 / ₦0. Do not upgrade Supabase or enable PITR.

## Important limitations

- Supabase Free does not include automatic daily backups or PITR.
- Supabase CLI `db dump` deliberately excludes managed schemas such as `auth` and `storage`; by default it also exports schema only, not data or custom roles. Do not describe that command alone as a full recovery backup.
- A direct PostgreSQL custom-format `pg_dump` is the preferred database archive to attempt for this project. It must be verified to include the application data and Auth rows needed for recovery.
- Storage currently has zero buckets and zero objects, so there are no Storage object bytes to export at this checkpoint.
- The production project has `supabase_vault` installed but currently has zero Vault secrets. The earlier local restore failed because the local PostgreSQL target lacked `supabase_vault`. A restore that omits Vault is an application-schema recovery test only, not proof of complete Supabase-managed-service recovery.
- Never paste the database password, connection string, service-role key or dump contents into ChatGPT, GitHub, issues or this repository.

## A. Create the fresh export on the owner's Windows machine

1. Open the NurseQuest Supabase Dashboard and select **Connect**.
2. Choose the **Session pooler** connection details. Confirm the project ref shown is `siuwpuftfvvsiwsyqzaf`. Do not use a connection string for MedSurg Mentor.
3. Open PowerShell in a trusted local terminal. Use the existing PostgreSQL 18.7 binaries previously installed at `C:\Program Files\PostgreSQL\18\bin`.
4. Paste the following block. Enter only the host, port and username shown by the Dashboard. The password is requested as a secure prompt and is not embedded in the command text.

```powershell
$ErrorActionPreference = "Stop"
$PgBin = "C:\Program Files\PostgreSQL\18\bin"
$BackupDir = Join-Path $env:USERPROFILE "Desktop\NurseQuest-Recovery-2026-12-12"
New-Item -ItemType Directory -Force -Path $BackupDir | Out-Null

$env:PGHOST = Read-Host "Session pooler host from the NurseQuest Connect panel"
$env:PGPORT = Read-Host "Session pooler port from the NurseQuest Connect panel"
$env:PGUSER = Read-Host "Session pooler username from the NurseQuest Connect panel"
$env:PGDATABASE = "postgres"
$env:PGSSLMODE = "require"

$SecurePassword = Read-Host "NurseQuest database password" -AsSecureString
$PasswordPtr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($SecurePassword)
try {
    $env:PGPASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($PasswordPtr)

    & "$PgBin\pg_dump.exe" --version
    if ($LASTEXITCODE -ne 0) { throw "pg_dump version check failed." }

    & "$PgBin\pg_dump.exe" --format=custom --verbose --file (Join-Path $BackupDir "nursequest-production-full.dump")
    if ($LASTEXITCODE -ne 0) { throw "pg_dump failed. Do not treat the file as a valid backup." }

    & "$PgBin\pg_restore.exe" --list (Join-Path $BackupDir "nursequest-production-full.dump") |
        Set-Content -Encoding utf8 (Join-Path $BackupDir "nursequest-production-full.toc.txt")
    if ($LASTEXITCODE -ne 0) { throw "Archive table-of-contents verification failed." }

    Get-FileHash (Join-Path $BackupDir "nursequest-production-full.dump") -Algorithm SHA256 |
        Format-List | Out-File -Encoding utf8 (Join-Path $BackupDir "nursequest-production-full.sha256.txt")

    Get-Item (Join-Path $BackupDir "nursequest-production-full.dump") |
        Select-Object Name,Length,LastWriteTime | Format-List
}
finally {
    Remove-Item Env:\PGPASSWORD -ErrorAction SilentlyContinue
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($PasswordPtr)
}
```

5. Inspect the TOC file and confirm it contains the expected application schemas/tables, Auth users and the current migration history. If `pg_dump` reports permission errors for managed schemas, stop and record the exact error; do not label a partial export as full.
6. Copy the dump, TOC and SHA-256 file to a second owner-controlled location. Encrypt the copy at rest. Do not put either copy in the Git repository.

## B. Record the source checkpoint

Before restore testing, record:
- project ref and database version;
- export timestamp and time zone;
- `pg_dump --version` and `pg_restore --version`;
- archive size and SHA-256;
- production migration versions;
- counts from the read-only checkpoint query: 3 Auth users, 3 profiles, 2 content items, 2 content versions, 0 private answer keys, 2 review decisions, 0 clinical error reports, 0 Storage buckets/objects and 0 Vault secrets.

Counts are checkpoint metadata, not a substitute for restoring the archive.

## C. Restore-test in isolation

1. Use a new disposable local database only. Never point `pg_restore` at the production connection string.
2. Confirm the local PostgreSQL/Supabase version and available extensions first. The production project currently has `supabase_vault` version 0.3.2. If the target lacks that extension, do not silently ignore the failure. Because the production Vault currently has zero secrets, you may perform a clearly labelled application-data restore excluding only the unavailable Vault extension/schema, but this does not close full managed-service recovery.
3. Restore the archive into an empty disposable target. Do not use destructive flags against any database containing needed work.
4. Verify at minimum:
   - Auth users and profiles reconcile to the recorded counts;
   - worlds, pathways, regions, levels, quests and content records reconcile;
   - all public tables and RLS policies exist;
   - function definitions, grants, sequences and foreign keys are present;
   - extension availability is recorded;
   - migration history matches the recorded checkpoint;
   - private answer keys and review decisions reconcile;
   - the application can authenticate against a local test configuration if the restore target supports Supabase Auth.
5. Record every omitted schema, role, extension, secret or managed service. A partial restore must remain labelled partial.
6. Do not create, delete or modify production Auth users or production content to simulate a restore.

## D. Close-out evidence

The backup gate can be marked complete only when:
- the fresh archive exists, has a verified SHA-256 and is stored in two owner-controlled locations;
- the restore target and exact restore commands are recorded;
- schema/data/Auth counts reconcile;
- RLS, policies, grants and extension limitations are documented;
- a real application-level recovery test is passed or any remaining managed-service limitation is explicitly accepted by the owner.

**Hard stop:** no production migrations, Foundations imports, review submissions or publication until this runbook has a verified fresh export, a documented restore result and explicit owner approval for the proposed production operation.
