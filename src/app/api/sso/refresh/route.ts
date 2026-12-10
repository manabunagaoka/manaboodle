// An app's server swaps its refresh token for a new 15-minute access token
// (src/lib/sso-tokens.ts). Called with { app, refresh_token } and
// "Authorization: Bearer <app secret>". A 401 means the person must sign in
// again: the session ended, or their access to the app was revoked.
import { NextRequest, NextResponse } from 'next/server'
import { appFromSecret, refreshTokens } from '@/lib/sso-tokens'

export async function POST(request: NextRequest) {
  try {
    const { app: slug, refresh_token: refresh } = await request.json()
    const app = await appFromSecret(slug, request.headers.get('authorization'))
    if (!app) return NextResponse.json({ error: 'Unknown app or wrong secret' }, { status: 401 })
    if (typeof refresh !== 'string' || !refresh) {
      return NextResponse.json({ error: 'Missing refresh_token' }, { status: 400 })
    }
    const tokens = await refreshTokens(app, refresh)
    if (!tokens) return NextResponse.json({ error: 'Session ended' }, { status: 401 })
    return NextResponse.json(tokens, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('SSO refresh error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
