// Manaboodle's own sign-in tokens for apps (AUTH_CORE_PLAN.md, Step 2).
//
// After sign-in, an app receives a one-time code in the web address. Its
// server swaps the code, with the app's secret, for two things:
//
// - an access token: a signed statement of who the person is and their role
//   in that one app, good for 15 minutes. The app checks the signature itself
//   with Manaboodle's public key (/api/sso/jwks), so it never has to ask
//   Manaboodle on an ordinary page.
// - a refresh token, good for 30 days, which the app's server swaps for a new
//   access token when the old one runs out. That swap is the only regular
//   call to Manaboodle, and it is where revoked access takes effect.
//
// The refresh token is useless without the app's secret, so it is not
// rotated on each use; that keeps two of an app's servers refreshing at the
// same moment from signing the person out.
//
// Server only. The private key is MANABOODLE_TOKEN_KEY, an EC P-256 private
// key in JWK form (scripts/make-token-key.mjs makes one).
import { createHash, createPrivateKey, createPublicKey, randomBytes, sign, timingSafeEqual, type KeyObject } from 'crypto'
import { createServiceClient } from '@/lib/supabase-server'
import { ensureAppAccess } from '@/lib/sso-access'
import type { SsoApp } from '@/lib/sso-apps'

export const ISSUER = 'https://www.manaboodle.com'
export const ACCESS_SECONDS = 15 * 60
const REFRESH_DAYS = 30
const CODE_SECONDS = 60

interface SigningKey {
  kid: string
  privateKey: KeyObject
  publicJwk: Record<string, string>
}

let cached: SigningKey | null = null

function signingKey(): SigningKey {
  if (cached) return cached
  const raw = process.env.MANABOODLE_TOKEN_KEY
  if (!raw) throw new Error('MANABOODLE_TOKEN_KEY is not set')
  const jwk = JSON.parse(raw)
  if (!jwk.kid) throw new Error('MANABOODLE_TOKEN_KEY has no kid')
  const privateKey = createPrivateKey({ key: jwk, format: 'jwk' })
  const pub = createPublicKey(privateKey).export({ format: 'jwk' }) as Record<string, string>
  cached = {
    kid: jwk.kid,
    privateKey,
    publicJwk: { kty: pub.kty, crv: pub.crv, x: pub.x, y: pub.y, kid: jwk.kid, alg: 'ES256', use: 'sig' },
  }
  return cached
}

// What /api/sso/jwks publishes. A list, so a new key can be added beside the
// old one when keys are changed.
export function publicKeys() {
  return { keys: [signingKey().publicJwk] }
}

const b64url = (data: Buffer | string) => Buffer.from(data).toString('base64url')

export interface AppTokenClaims {
  sub: string // ManaboodleUser.id, the id the apps already store
  email: string
  name: string
  role: string
}

export function signAppToken(app: SsoApp, claims: AppTokenClaims): string {
  const key = signingKey()
  const now = Math.floor(Date.now() / 1000)
  const header = { alg: 'ES256', typ: 'JWT', kid: key.kid }
  const payload = { iss: ISSUER, aud: app.slug, iat: now, exp: now + ACCESS_SECONDS, ...claims }
  const input = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(payload))}`
  // ES256 signatures in a JWT are the raw 64 bytes, not DER
  const signature = sign('sha256', Buffer.from(input), { key: key.privateKey, dsaEncoding: 'ieee-p1363' })
  return `${input}.${b64url(signature)}`
}

const hash = (value: string) => createHash('sha256').update(value).digest('hex')
const newSecret = () => randomBytes(32).toString('base64url')

// Apps send their secret as "Authorization: Bearer <secret>". Secrets are long
// and random, so a plain SHA-256 of them is enough to store.
export async function appFromSecret(slug: unknown, authHeader: string | null): Promise<SsoApp | null> {
  if (typeof slug !== 'string' || !authHeader?.startsWith('Bearer ')) return null
  const supabase = createServiceClient()
  const { data } = await supabase
    .from('App')
    .select('id, slug, name, returnOrigins, signupOpen, approvedDomains, secretHash')
    .eq('slug', slug)
    .eq('active', true)
    .maybeSingle()
  if (!data?.secretHash) return null
  const given = Buffer.from(hash(authHeader.substring(7)))
  const stored = Buffer.from(data.secretHash)
  if (given.length !== stored.length || !timingSafeEqual(given, stored)) return null
  const { secretHash: _omit, ...app } = data
  return app as SsoApp
}

// Made after the person has signed in and been checked for access. Goes back
// to the app in the web address, so it is short-lived and works once.
export async function issueCode(app: SsoApp, authUserId: string): Promise<string> {
  const code = newSecret()
  const supabase = createServiceClient()
  const { error } = await supabase.from('SsoCode').insert({
    codeHash: hash(code),
    authUserId,
    appId: app.id,
    expiresAt: new Date(Date.now() + CODE_SECONDS * 1000).toISOString(),
  })
  if (error) throw new Error(`Could not make a sign-in code: ${error.message}`)
  return code
}

// Marks the code used in the same statement that finds it, so two requests
// with one code cannot both succeed.
async function redeemCode(app: SsoApp, code: string): Promise<string | null> {
  const supabase = createServiceClient()
  const { data } = await supabase
    .from('SsoCode')
    .update({ usedAt: new Date().toISOString() })
    .eq('codeHash', hash(code))
    .eq('appId', app.id)
    .is('usedAt', null)
    .gt('expiresAt', new Date().toISOString())
    .select('authUserId')
    .maybeSingle()
  return data?.authUserId ?? null
}

export interface AppSessionTokens {
  access_token: string
  refresh_token?: string
  expires_in: number
  user: { id: string; email: string; name: string; role: string }
}

// The person's profile and role, checked fresh each time a token is made
async function currentClaims(app: SsoApp, authUserId: string): Promise<AppTokenClaims | null> {
  const supabase = createServiceClient()
  const { data: profile } = await supabase
    .from('ManaboodleUser')
    .select('id, email, name')
    .eq('authUserId', authUserId)
    .maybeSingle()
  if (!profile) return null
  const role = await ensureAppAccess(app, authUserId)
  if (!role) return null
  return { sub: profile.id, email: profile.email, name: profile.name, role }
}

function tokensFor(app: SsoApp, claims: AppTokenClaims, refresh?: string): AppSessionTokens {
  return {
    access_token: signAppToken(app, claims),
    ...(refresh ? { refresh_token: refresh } : {}),
    expires_in: ACCESS_SECONDS,
    user: { id: claims.sub, email: claims.email, name: claims.name, role: claims.role },
  }
}

export async function exchangeCode(app: SsoApp, code: string): Promise<AppSessionTokens | null> {
  const authUserId = await redeemCode(app, code)
  if (!authUserId) return null
  const claims = await currentClaims(app, authUserId)
  if (!claims) return null

  const refresh = newSecret()
  const supabase = createServiceClient()
  const { error } = await supabase.from('AppSession').insert({
    authUserId,
    appId: app.id,
    refreshHash: hash(refresh),
    expiresAt: new Date(Date.now() + REFRESH_DAYS * 86400 * 1000).toISOString(),
  })
  if (error) throw new Error(`Could not start the app session: ${error.message}`)
  return tokensFor(app, claims, refresh)
}

export async function refreshTokens(app: SsoApp, refresh: string): Promise<AppSessionTokens | null> {
  const supabase = createServiceClient()
  const { data: session } = await supabase
    .from('AppSession')
    .select('id, authUserId')
    .eq('refreshHash', hash(refresh))
    .eq('appId', app.id)
    .is('revokedAt', null)
    .gt('expiresAt', new Date().toISOString())
    .maybeSingle()
  if (!session) return null

  // Someone whose access was revoked or has expired gets nothing more
  const claims = await currentClaims(app, session.authUserId)
  if (!claims) {
    await supabase.from('AppSession').update({ revokedAt: new Date().toISOString() }).eq('id', session.id)
    return null
  }
  await supabase.from('AppSession').update({ lastUsedAt: new Date().toISOString() }).eq('id', session.id)
  return tokensFor(app, claims)
}

export async function revokeRefresh(app: SsoApp, refresh: string): Promise<void> {
  const supabase = createServiceClient()
  await supabase
    .from('AppSession')
    .update({ revokedAt: new Date().toISOString() })
    .eq('refreshHash', hash(refresh))
    .eq('appId', app.id)
    .is('revokedAt', null)
}

// The handoff step used by the sign-in pages: either a code for an app that
// has moved to Step 2, or nothing, meaning the page should hand over the
// Supabase tokens the old way.
export async function handoffCode(app: SsoApp & { handoff?: string }, authUserId: string): Promise<string | null> {
  return app.handoff === 'code' ? issueCode(app, authUserId) : null
}
