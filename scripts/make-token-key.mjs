// Makes Manaboodle's signing key for app tokens (src/lib/sso-tokens.ts) and
// adds it to .env.local as MANABOODLE_TOKEN_KEY. It never prints the key.
// Copy the line into Vercel's environment settings by hand.
//
//   node scripts/make-token-key.mjs
import { generateKeyPairSync } from 'crypto'
import { readFileSync, appendFileSync, existsSync } from 'fs'

const file = new URL('../.env.local', import.meta.url)
const existing = existsSync(file) ? readFileSync(file, 'utf8') : ''
if (/^MANABOODLE_TOKEN_KEY=/m.test(existing)) {
  console.log('.env.local already has MANABOODLE_TOKEN_KEY; nothing changed.')
  process.exit(0)
}
const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' })
const jwk = { ...privateKey.export({ format: 'jwk' }), kid: `mb-${new Date().toISOString().slice(0, 10)}` }
appendFileSync(file, `${existing.endsWith('\n') || !existing ? '' : '\n'}MANABOODLE_TOKEN_KEY='${JSON.stringify(jwk)}'\n`)
console.log(`Added MANABOODLE_TOKEN_KEY (key id ${jwk.kid}) to .env.local.`)
