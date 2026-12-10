// Manaboodle's public key for checking the apps' sign-in tokens
// (src/lib/sso-tokens.ts). Apps fetch it once and keep it.
import { NextResponse } from 'next/server'
import { publicKeys } from '@/lib/sso-tokens'

export async function GET() {
  try {
    return NextResponse.json(publicKeys(), {
      headers: { 'Cache-Control': 'public, max-age=3600' },
    })
  } catch (error) {
    console.error('JWKS error:', error)
    return NextResponse.json({ error: 'Signing key not set up' }, { status: 503 })
  }
}
