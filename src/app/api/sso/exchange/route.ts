// An app's server swaps the one-time code it was handed for Manaboodle tokens
// (src/lib/sso-tokens.ts). Called with { app, code } and
// "Authorization: Bearer <app secret>".
import { NextRequest, NextResponse } from 'next/server'
import { appFromSecret, exchangeCode } from '@/lib/sso-tokens'

export async function POST(request: NextRequest) {
  try {
    const { app: slug, code } = await request.json()
    const app = await appFromSecret(slug, request.headers.get('authorization'))
    if (!app) return NextResponse.json({ error: 'Unknown app or wrong secret' }, { status: 401 })
    if (typeof code !== 'string' || !code) {
      return NextResponse.json({ error: 'Missing code' }, { status: 400 })
    }
    const tokens = await exchangeCode(app, code)
    if (!tokens) return NextResponse.json({ error: 'Code used, expired or not for this app' }, { status: 401 })
    return NextResponse.json(tokens, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('SSO exchange error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
