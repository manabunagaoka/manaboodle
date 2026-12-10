-- AUTH_CORE_PLAN.md, Step 2: one-time codes and Manaboodle's own tokens.
-- Run once in the SQL Editor of manaboodle-auth. It only adds; nothing that
-- Forks or Prosody uses today changes until an app's "handoff" is set to
-- 'code'.

-- How an app receives a person after sign-in.
--   'tokens': the old way, Supabase's tokens in the web address
--   'code':   a one-time code the app's server swaps for Manaboodle tokens
ALTER TABLE "App" ADD COLUMN IF NOT EXISTS "handoff" VARCHAR(10) NOT NULL DEFAULT 'tokens';

-- A one-time code: used once, within a minute. Only its hash is kept.
CREATE TABLE IF NOT EXISTS "SsoCode" (
  "codeHash" TEXT PRIMARY KEY,
  "authUserId" UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  "appId" UUID NOT NULL REFERENCES "App"("id") ON DELETE CASCADE,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "usedAt" TIMESTAMPTZ,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- A person signed in to one app. The app holds the refresh token and swaps
-- it for a new 15-minute token; only its hash is kept here. Revoking the row
-- signs the person out of that app within 15 minutes.
CREATE TABLE IF NOT EXISTS "AppSession" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "authUserId" UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  "appId" UUID NOT NULL REFERENCES "App"("id") ON DELETE CASCADE,
  "refreshHash" TEXT NOT NULL UNIQUE,
  "expiresAt" TIMESTAMPTZ NOT NULL,
  "revokedAt" TIMESTAMPTZ,
  "lastUsedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS "AppSession_user_app" ON "AppSession" ("authUserId", "appId");

ALTER TABLE "SsoCode" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AppSession" ENABLE ROW LEVEL SECURITY;

-- Manaboodle's server key only, as for the other tables
GRANT SELECT, INSERT, UPDATE, DELETE ON "SsoCode", "AppSession" TO service_role;
