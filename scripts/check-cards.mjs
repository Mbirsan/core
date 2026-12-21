/**
 * Check that every business card a change touches links Google Scholar and ORCID.
 *
 * Run:  npm run check-cards            the person files this branch adds or changes
 *       npm run check-cards -- --all   every member whose card is on
 *       npm run check-cards -- src/data/people/doe.js ...
 *
 * A member's card is on when their file in src/data/people has `card: true`.
 * Such a file must carry, in `links`:
 *   scholar  a Google Scholar profile: https://scholar.google.com/citations?user=<id>
 *   orcid    an ORCID iD: https://orcid.org/0000-0002-1825-0097 (the check digit is checked)
 * Files without `card: true` are not checked.
 *
 * Which files changed: everything that differs from the main branch of the site
 * (`upstream/main` in a fork set up as in CONTRIBUTING.md, else `origin/main`; on
 * GitHub, the pull request's base), plus uncommitted and new files. The pull
 * request check on GitHub runs this, so a card without both links cannot be
 * merged. Checking every card instead would fail until every member has done
 * theirs; `--all` shows where that stands.
 */
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const PEOPLE = 'src/data/people/'

const git = (...args) => {
  try {
    return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return null
  }
}

/** The branch this one will be merged into. */
function baseRef() {
  if (process.env.GITHUB_BASE_REF) return `origin/${process.env.GITHUB_BASE_REF}`
  for (const ref of ['upstream/main', 'origin/main']) if (git('rev-parse', '--verify', '--quiet', ref)) return ref
  return null
}

/** Person files added or changed on this branch, committed or not. */
function changedPersonFiles() {
  const base = baseRef()
  if (!base) {
    console.error('check-cards: no main branch to compare with (upstream/main or origin/main). Run `git fetch` first, or name the files.')
    process.exit(1)
  }
  const lists = [
    git('diff', '--name-only', '--diff-filter=AMR', `${base}...HEAD`),
    git('diff', '--name-only', '--diff-filter=AMR', 'HEAD'),
    git('ls-files', '--others', '--exclude-standard', PEOPLE),
  ]
  const files = new Set(lists.filter(Boolean).flatMap((list) => list.split('\n')))
  return [...files].filter((file) => file.startsWith(PEOPLE) && file.endsWith('.js') && !file.endsWith('/index.js'))
}

/** ORCID iDs end in an ISO 7064 MOD 11-2 check digit. */
function orcidChecksumOk(id) {
  const digits = id.replace(/-/g, '')
  let total = 0
  for (const digit of digits.slice(0, -1)) total = (total + Number(digit)) * 2
  const result = (12 - (total % 11)) % 11
  const expected = result === 10 ? 'X' : String(result)
  return digits.at(-1) === expected
}

function checkOrcid(value) {
  if (!value) return 'no ORCID iD (`links.orcid`). Register for free at https://orcid.org/register, then write `orcid: \'https://orcid.org/<your iD>\'`.'
  const match = String(value).match(/^https:\/\/orcid\.org\/(\d{4}-\d{4}-\d{4}-\d{3}[\dX])$/)
  if (!match) return `\`links.orcid\` is "${value}"; write it as https://orcid.org/0000-0000-0000-0000.`
  if (!orcidChecksumOk(match[1])) return `\`links.orcid\` ${match[1]} is not a valid ORCID iD (its check digit does not match). Copy it from your ORCID record.`
  return null
}

function checkScholar(value) {
  if (!value) return 'no Google Scholar profile (`links.scholar`). Create one at https://scholar.google.com (My profile), make it public, then copy its address.'
  let url
  try {
    url = new URL(value)
  } catch {
    return `\`links.scholar\` is "${value}", which is not an address.`
  }
  if (!/^scholar\.google\.[a-z.]+$/.test(url.hostname) || url.pathname !== '/citations' || !url.searchParams.get('user')) {
    return `\`links.scholar\` is "${value}"; it must be your profile address, https://scholar.google.com/citations?user=<id>.`
  }
  return null
}

const args = process.argv.slice(2)
let files
if (args.includes('--all')) {
  const { people } = await import(pathToFileURL(path.join(ROOT, PEOPLE, 'index.js')))
  files = people.filter((member) => member.card === true).map((member) => `${PEOPLE}${member.slug}.js`)
} else if (args.length) {
  files = args.map((file) => path.relative(ROOT, path.resolve(file)).split(path.sep).join('/'))
} else {
  files = changedPersonFiles()
}

let checked = 0
const problems = []
for (const file of files) {
  if (!existsSync(path.join(ROOT, file))) continue
  const { default: member } = await import(pathToFileURL(path.join(ROOT, file)))
  if (member?.card !== true) continue
  checked++
  for (const problem of [checkScholar(member.links?.scholar), checkOrcid(member.links?.orcid)]) {
    if (problem) problems.push(`${file} (${member.name}): ${problem}`)
  }
}

if (problems.length) {
  console.error('check-cards: a business card must link Google Scholar and ORCID.\n')
  for (const problem of problems) console.error(`  - ${problem}`)
  console.error('\nSee wiki/your-business-card.md.')
  process.exit(1)
}
console.log(`check-cards: ok — ${checked} card(s) checked${checked ? '' : ' (no changed person file has its card on)'}`)
