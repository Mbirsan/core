import { useState } from 'react'
import { FaCheck, FaEnvelope, FaExternalLinkAlt, FaGithub, FaGlobe, FaLink, FaLinkedin } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { SiGooglescholar, SiOrcid } from 'react-icons/si'
import { publicationsByMember } from '../../data/publications'
import { getMemberBySlug, hasCard } from '../../data/team'
import { titleLabel } from '../../data/titles'
import { useLanguage } from '../../i18n/useLanguage'
import assetUrl from '../../utils/assetUrl'
import formatAuthorName from '../../utils/formatAuthorName'
import memberPath from '../../utils/memberPath'
import { SITE_URL } from '../../routes'
import MemberLink from './MemberLink'

// The links a card can carry, in the order they are shown. A link the member
// has not given is left out.
const LINKS = [
  { key: 'website', icon: FaGlobe, label: ['Website', 'Website'] },
  { key: 'scholar', icon: SiGooglescholar, label: ['Google Scholar', 'Google Scholar'] },
  { key: 'orcid', icon: SiOrcid, label: ['ORCID', 'ORCID'] },
  { key: 'linkedin', icon: FaLinkedin, label: ['LinkedIn', 'LinkedIn'] },
  { key: 'x', icon: FaXTwitter, label: ['X', 'X'] },
  { key: 'github', icon: FaGithub, label: ['GitHub', 'GitHub'] },
]

const KICKER = 'text-xs font-bold uppercase tracking-[0.22em] text-primary-700'

// What a card shows where the member has not written their part yet.
const Tbd = () => <p className="text-sm font-semibold italic text-slate-400">TBD</p>

const displayName = (member) => (member.prefix ? `${member.prefix} ${member.name}` : member.name)

/** Copies the card's public address, so it can be pasted into a profile or a mail. */
const CopyLink = ({ slug }) => {
  const { pick } = useLanguage()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL + memberPath(slug))
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // No clipboard access (an http page, an old browser): the address bar has it.
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-primary-300 hover:text-primary-700"
    >
      {copied ? <FaCheck className="h-3 w-3" aria-hidden="true" /> : <FaLink className="h-3 w-3" aria-hidden="true" />}
      {copied ? pick('Link copied', 'Link kopiert') : pick('Copy link to this card', 'Link zu dieser Karte kopieren')}
    </button>
  )
}

const Paper = ({ publication, slug }) => {
  const hasUrl = publication.url && publication.url !== '#'
  const split = publication.title.lastIndexOf(' ') + 1
  const head = publication.title.slice(0, split)
  const last = publication.title.slice(split)
  return (
    <li className="border-t border-slate-100 py-3 first:border-t-0 first:pt-0">
      <p className="text-sm font-bold leading-snug text-slate-900">
        {hasUrl ? (
          <a href={publication.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-primary-700">
            {head}
            {/* The icon stays on the line of the title's last word. */}
            <span className="whitespace-nowrap">
              {last}
              <FaExternalLinkAlt className="ml-1.5 inline h-2.5 w-2.5 align-baseline text-slate-400" aria-hidden="true" />
            </span>
          </a>
        ) : (
          publication.title
        )}
      </p>
      <p className="mt-1 text-xs leading-5 text-slate-600">
        {publication.authors.map((author, index) => (
          <span key={`${author.name}-${index}`}>
            {index > 0 && ', '}
            {author.memberSlug && author.memberSlug !== slug && hasCard(getMemberBySlug(author.memberSlug)) ? (
              <MemberLink slug={author.memberSlug} className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 transition hover:text-primary-700 hover:decoration-primary-400">
                {formatAuthorName(author.name)}
              </MemberLink>
            ) : (
              <span className={author.memberSlug ? 'font-semibold text-slate-800' : undefined}>{formatAuthorName(author.name)}</span>
            )}
          </span>
        ))}
      </p>
      <p className="mt-0.5 text-xs font-semibold text-slate-500">
        {publication.venue} · {publication.year}
      </p>
    </li>
  )
}

/**
 * A member's business card: who they are, how to reach them, what they work on
 * and what they wrote. Shown in the modal (BusinessCardModal) and on the
 * card's own page (pages/MemberCard). `headingId` names the dialog.
 */
const BusinessCard = ({ member, headingId }) => {
  const { pick } = useLanguage()
  const txt = (pair) => pick(pair[1], pair[0])
  const papers = publicationsByMember(member.slug)
  const links = LINKS.filter(({ key }) => member.links?.[key])
  const hasPhoto = member.photo && member.photo !== '/placeholder-avatar.svg'

  return (
    <article className="text-left">
      <header className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
        <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-gradient-to-br from-primary-400 to-primary-600">
          {hasPhoto ? (
            <img src={assetUrl(member.photo)} alt="" width="112" height="112" className="h-full w-full object-cover" />
          ) : (
            <svg viewBox="0 0 400 400" className="h-3/4 w-3/4 text-white" fill="currentColor" aria-hidden="true">
              <circle cx="200" cy="150" r="70" />
              <path d="M 80 380 Q 200 270 320 380 Z" />
            </svg>
          )}
        </div>
        <div className="min-w-0">
          <h1 id={headingId} className="font-heading text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl">
            {displayName(member)}
          </h1>
          <p className="mt-1 text-base font-semibold text-primary-700">{txt(titleLabel(member))}</p>
          <ul className="mt-2 space-y-0.5 text-sm leading-6 text-slate-600">
            {member.affiliations.map(({ institution, department }) => (
              <li key={institution.shortName}>
                {institution.name}
                {department ? <span className="text-slate-500"> · {department}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="inline-flex max-w-full items-center gap-2 rounded-full bg-primary-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-primary-800"
          >
            <FaEnvelope className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{member.email}</span>
          </a>
        )}
        {links.map(({ key, icon: Icon, label }) => (
          <a
            key={key}
            href={member.links[key]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary-300 hover:text-primary-700"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {txt(label)}
          </a>
        ))}
      </div>

      <div className="mt-8 grid gap-8 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section>
          <h2 className={KICKER}>{pick('About', 'Über mich')}</h2>
          <div className="mt-2">
            {member.bio ? <p className="text-base leading-7 text-slate-700">{txt(member.bio)}</p> : <Tbd />}
          </div>
        </section>
        <section>
          <h2 className={KICKER}>{pick('Research topics', 'Forschungsthemen')}</h2>
          <div className="mt-2">
            {member.researchTopics?.length ? (
              <ul className="flex flex-wrap gap-1.5">
                {member.researchTopics.map((topic) => (
                  <li key={topic[1]} className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-700">
                    {txt(topic)}
                  </li>
                ))}
              </ul>
            ) : (
              <Tbd />
            )}
          </div>
        </section>
      </div>

      <section className="mt-8">
        <h2 className={KICKER}>
          {pick('Publications', 'Publikationen')}
          {papers.length > 0 && <span className="ml-2 text-slate-400">{papers.length}</span>}
        </h2>
        <div className="mt-3">
          {papers.length > 0 ? (
            <ul>
              {papers.map((publication) => (
                <Paper key={publication.id} publication={publication} slug={member.slug} />
              ))}
            </ul>
          ) : member.links?.scholar ? (
            <a href={member.links.scholar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-primary-700 hover:text-primary-800">
              <SiGooglescholar className="h-3.5 w-3.5" aria-hidden="true" />
              {pick('Publications on Google Scholar', 'Publikationen auf Google Scholar')}
            </a>
          ) : (
            <Tbd />
          )}
        </div>
      </section>

      <footer className="mt-8 border-t border-slate-100 pt-5">
        <CopyLink slug={member.slug} />
      </footer>
    </article>
  )
}

export default BusinessCard
