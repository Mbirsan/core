/**
 * Add a paper from its DOI.
 *
 * Run:  npm run add-paper -- <DOI or arXiv id> [--dry-run]
 *
 *   npm run add-paper -- 10.1109/ICTAI62512.2024.00067
 *   npm run add-paper -- https://doi.org/10.1109/ICTAI62512.2024.00067
 *   npm run add-paper -- arXiv:2509.20899
 *
 * It asks doi.org for the paper's metadata (the public DOI resolver; it covers
 * Crossref DOIs and arXiv's DataCite DOIs), and writes src/data/papers/<id>.json
 * with title, authors, venue, year, date, type, status and link. Authors who are
 * CORE members get their `memberSlug`, matched by name against src/data/people,
 * and are written with the spelling the site uses for them.
 *
 * Check the file afterwards. The script prints what it could not decide:
 *   - `topics` is left empty; give the paper one or two ids from
 *     src/data/publicationTopics.js.
 *   - `venue` is the full name the publisher gives ("2024 IEEE 36th International
 *     Conference on Tools with Artificial Intelligence (ICTAI)"); the list uses
 *     short ones ("IEEE 36th ICTAI").
 *   - `type` is a guess from the publisher's record type.
 * `abstract`, `image` and `code` are optional; see wiki/editing-content.md.
 *
 * With --dry-run it prints the entry instead of writing it.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { people } from '../src/data/people/index.js'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const PAPERS = path.join(ROOT, 'src', 'data', 'papers')

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const input = args.find((arg) => !arg.startsWith('--'))
if (!input) {
  console.error('Usage: npm run add-paper -- <DOI or arXiv id> [--dry-run]')
  process.exit(1)
}

/** "https://doi.org/10.x/y", "doi:10.x/y", "arXiv:2509.20899" -> "10.x/y". */
function toDoi(value) {
  const text = value.trim()
  const arxiv = text.match(/^(?:arxiv:|https?:\/\/arxiv\.org\/abs\/)(\d{4}\.\d{4,5})(?:v\d+)?$/i)
  if (arxiv) return `10.48550/arXiv.${arxiv[1]}`
  const doi = text.replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:)/i, '')
  if (!/^10\.\d{4,9}\/\S+$/.test(doi)) {
    console.error(`Not a DOI or arXiv id: ${value}`)
    process.exit(1)
  }
  return doi
}

/** Lower case, no accents, umlauts written out the same way on both sides. */
const fold = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/oe/g, 'o')
    .replace(/ae/g, 'a')
    .replace(/ue/g, 'u')
const words = (text) => fold(text).split(/[^a-z]+/).filter(Boolean)

/** The member this author is, or null: same family name, same first initial. */
function matchMember(author) {
  const family = words(author.family || '')
  const given = words(author.given || '')
  if (!family.length) return null
  const hits = people.filter((member) => {
    const parts = words(member.name)
    const last = parts[parts.length - 1]
    const firsts = parts.slice(0, -1)
    return family.includes(last) && given.some((g) => firsts.some((f) => f[0] === g[0]))
  })
  return hits.length === 1 ? hits[0] : null
}

/** "David Szilagyi" -> "Szilagyi, David", the way the paper files store names. */
const listName = (fullName) => {
  const parts = fullName.trim().split(/\s+/)
  return `${parts.pop()}, ${parts.join(' ')}`
}

const STOP = new Set(['a', 'an', 'the', 'on', 'of', 'for', 'to', 'in', 'and', 'with', 'towards', 'toward', 'via', 'from', 'is', 'are', 'how', 'what', 'when', 'why', 'do', 'does', 'can'])

function makeId(record) {
  const first = record.author?.[0]
  const family = words(first?.family || first?.literal || 'anon').join('')
  const year = record.issued?.['date-parts']?.[0]?.[0] ?? ''
  const word = words(text(record.title)).find((w) => !STOP.has(w)) || 'paper'
  return `${family}${year}${word}`
}

const text = (value) => (Array.isArray(value) ? value[0] : value) || ''

function guessType(record, venue) {
  const kind = record.type
  if (/workshop/i.test(venue)) return 'Workshop'
  if (['proceedings-article', 'paper-conference'].includes(kind)) return 'Conference'
  if (['journal-article', 'article-journal'].includes(kind)) return 'Journal'
  if (['thesis', 'dissertation'].includes(kind)) return 'Thesis'
  if (['posted-content', 'article'].includes(kind) || /arxiv/i.test(record.publisher || '')) return 'Preprint'
  return null
}

const doi = toDoi(input)

// Refuse a paper the site already has.
for (const file of readdirSync(PAPERS)) {
  const entry = JSON.parse(readFileSync(path.join(PAPERS, file), 'utf8'))
  if ((entry.url || '').toLowerCase().includes(doi.toLowerCase())) {
    console.error(`Already on file: src/data/papers/${file}`)
    process.exit(1)
  }
}

const response = await fetch(`https://doi.org/${encodeURI(doi)}`, {
  headers: { Accept: 'application/vnd.citationstyles.csl+json', 'User-Agent': 'core-site-add-paper' },
  redirect: 'follow',
})
if (!response.ok) {
  console.error(`doi.org answered ${response.status} for ${doi}. Check the DOI, or copy an existing file in src/data/papers and fill it in by hand.`)
  process.exit(1)
}
const record = await response.json()

const notes = []
const authors = (record.author || []).map((author) => {
  const member = matchMember(author)
  if (member) return { name: listName(member.name), memberSlug: member.slug }
  const name = author.family ? `${author.family}, ${author.given || ''}`.replace(/, $/, '') : author.literal || ''
  return { name, memberSlug: null }
})
const members = authors.filter((author) => author.memberSlug)
if (!members.length) notes.push('No author matched a CORE member. Set `memberSlug` on the right authors, or the paper shows on no business card.')

const venue = text(record['container-title']) || text(record['event-title']) || (/arxiv/i.test(record.publisher || '') ? 'arXiv' : record.publisher || '')
const type = guessType(record, venue)
if (!type) notes.push(`Could not tell the type from "${record.type}". Set \`type\` to Conference, Journal, Workshop, Preprint or Thesis.`)

const [year, month] = record.issued?.['date-parts']?.[0] ?? []
if (!year) notes.push('The record has no year. Set `year` and `date`.')
if (year && !month) notes.push('The record gives only the year. Set the month in `date` ("YYYY-MM").')
const isArxiv = doi.toLowerCase().startsWith('10.48550/arxiv.')

const entry = {
  id: makeId(record),
  title: text(record.title).replace(/\s+/g, ' ').trim(),
  authors,
  venue,
  year: year ?? null,
  date: year ? (month ? `${year}-${String(month).padStart(2, '0')}` : String(year)) : '',
  type: type ?? 'Conference',
  status: type === 'Preprint' ? 'Preprint' : 'Published',
  url: isArxiv ? `https://arxiv.org/abs/${doi.slice('10.48550/arXiv.'.length)}` : `https://doi.org/${doi}`,
  code: null,
  image: null,
  abstract: null,
  topics: [],
}

const file = path.join(PAPERS, `${entry.id}.json`)
if (existsSync(file)) {
  console.error(`A paper with the id ${entry.id} exists already: src/data/papers/${entry.id}.json. Is it the same paper?`)
  process.exit(1)
}

notes.push('Set `topics`: one or two ids from src/data/publicationTopics.js.')
notes.push(`Shorten \`venue\` if the list uses a short name for it (now "${venue}").`)

const json = JSON.stringify(entry, null, 2) + '\n'
if (dryRun) {
  console.log(json)
} else {
  writeFileSync(file, json)
  console.log(`Wrote src/data/papers/${entry.id}.json`)
}
console.log(`CORE members found: ${members.map((author) => author.memberSlug).join(', ') || 'none'}`)
console.log('\nStill to do:')
for (const note of notes) console.log(`  - ${note}`)
