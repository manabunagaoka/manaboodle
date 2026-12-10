// An app's server ends a person's session when they sign out of the app
// (src/lib/sso-tokens.ts). Called with { app, refresh_token } and
// "Authorization: Bearer <app secret>". Always answers ok for a known app,
// so it can be called without checking first.
import { NextRequest, NextResponse } from 'next/server'
import { appFromSecret, revokeRefresh } from '@/lib/sso-tokens'

export async function POST(request: NextRequest) {
  try {
    const { app: slug, refresh_token: refresh } = await request.json()
    const app = await appFromSecret(slug, request.headers.get('authorization'))
    if (!app) return NextResponse.json({ error: 'Unknown app or wrong secret' }, { status: 401 })
    if (typeof refresh === 'string' && refresh) await revokeRefresh(app, refresh)
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('SSO revoke error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
