/**
 * Publications, resolved at build time.
 *
 * Every paper is one file in `src/data/papers/<id>.json`, stored once with all its
 * authors. Add one with `npm run add-paper -- <DOI>` (scripts/add-paper.mjs), or copy
 * an existing file. The schema is documented in wiki/editing-content.md; `memberSlug`
 * on an author resolves against `slug` in `./team.js`.
 *
 * The files are bundled, not fetched: the prerendered HTML then ships with the
 * publications in it, and no route renders an empty state first.
 */
const files = import.meta.glob('./papers/*.json', { eager: true, import: 'default' })

/**
 * Every publication, newest first — the order all consumers want, so no call site
 * sorts again. Entries with no `date` sort last; papers of the same month sort by id,
 * so the order does not depend on how the files are listed.
 */
export const publications = Object.values(files).sort(
  (a, b) => (b.date || '').localeCompare(a.date || '') || a.id.localeCompare(b.id),
)

/** The subset carrying a preview image, for the two carousels. */
export const publicationsWithImages = publications.filter((publication) => publication.image)

/** The papers a member co-wrote, newest first. */
export const publicationsByMember = (slug) =>
  publications.filter((publication) => publication.authors.some((author) => author.memberSlug === slug))

export default publications
