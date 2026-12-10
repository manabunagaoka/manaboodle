// Makes the secret an app's server uses with /api/sso/exchange, /refresh and
// /revoke. Writes the secret into the app's own env file and prints the SQL
// that stores its hash in Manaboodle's App table. It never prints the secret.
//
//   node scripts/make-app-secret.mjs <app slug> <path to the app's env file> [variable name]
//
// The variable name defaults to MANABOODLE_APP_SECRET.
import { createHash, randomBytes } from 'crypto'
import { readFileSync, appendFileSync, existsSync } from 'fs'

const [slug, envFile, name = 'MANABOODLE_APP_SECRET'] = process.argv.slice(2)
if (!slug || !envFile) {
  console.error('Usage: node scripts/make-app-secret.mjs <app slug> <env file> [variable name]')
  process.exit(1)
}
const existing = existsSync(envFile) ? readFileSync(envFile, 'utf8') : ''
if (new RegExp(`^${name}=`, 'm').test(existing)) {
  console.error(`${envFile} already has ${name}; nothing changed.`)
  process.exit(1)
}
const secret = randomBytes(32).toString('base64url')
appendFileSync(envFile, `${existing.endsWith('\n') || !existing ? '' : '\n'}${name}=${secret}\n`)
const hash = createHash('sha256').update(secret).digest('hex')
console.log(`Added ${name} to ${envFile}. Run this in manaboodle-auth's SQL Editor:\n`)
console.log(`UPDATE "App" SET "secretHash" = '${hash}' WHERE "slug" = '${slug}';`)
