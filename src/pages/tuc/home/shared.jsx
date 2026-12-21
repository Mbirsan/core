import { FaEnvelope, FaGithub, FaGlobe, FaLinkedin, FaRegIdCard } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { SiGooglescholar, SiOrcid } from 'react-icons/si'
import MemberLink from '../../../components/team/MemberLink'
import { hasCard } from '../../../data/team'
import assetUrl from '../../../utils/assetUrl'

const initials = (name) => name.split(' ').map((n) => n[0]).join('').slice(0, 2)

// Photo or initials. Shape and size come from className.
export const MemberPhoto = ({ member, className = '', imgClassName = '', fallbackClassName = 'bg-slate-200 text-slate-600' }) => {
    const hasPhoto = member.photo && member.photo !== '/placeholder-avatar.svg'
    return (
        <div className={`relative overflow-hidden ${className}`}>
            {hasPhoto ? (
                <img
                    src={assetUrl(member.photo)}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${imgClassName}`}
                />
            ) : (
                <div className={`flex h-full w-full items-center justify-center font-semibold ${fallbackClassName}`} aria-label={member.name} role="img">
                    <span className="text-[1.6em]">{initials(member.name)}</span>
                </div>
            )}
        </div>
    )
}

// relative z-10: above a name link stretched over the whole row (tuc/Home.jsx).
const ICON_LINK = 'relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors'

// The links of a member without a business card, shown beside them instead.
const PROFILE_LINKS = [
    { key: 'website', icon: FaGlobe, label: 'Website' },
    { key: 'scholar', icon: SiGooglescholar, label: 'Google Scholar' },
    { key: 'orcid', icon: SiOrcid, label: 'ORCID' },
    { key: 'linkedin', icon: FaLinkedin, label: 'LinkedIn' },
    { key: 'x', icon: FaXTwitter, label: 'X' },
    { key: 'github', icon: FaGithub, label: 'GitHub' },
]

// A person's links: email and their business card, which carries the rest
// (Scholar, ORCID, LinkedIn, X, GitHub, website). A member without a card
// gets those profile links here instead. Icons with a 32px hit area; colour
// comes from className.
export const MemberLinks = ({ member, className = '' }) => (
    <div className={`flex flex-wrap items-center gap-1 ${className}`}>
        {member.email && (
            <a href={`mailto:${member.email}`} aria-label={`${member.name}: Email`} title="Email" className={ICON_LINK}>
                <FaEnvelope size={15} />
            </a>
        )}
        {hasCard(member) ? (
            <MemberLink slug={member.slug} aria-label={`${member.name}: Business card`} title="Business card" className={ICON_LINK}>
                <FaRegIdCard size={16} />
            </MemberLink>
        ) : (
            PROFILE_LINKS.filter(({ key }) => member.links?.[key]).map(({ key, icon: Icon, label }) => (
                <a key={key} href={member.links[key]} target="_blank" rel="noreferrer" aria-label={`${member.name}: ${label}`} title={label} className={ICON_LINK}>
                    <Icon size={15} />
                </a>
            ))
        )}
    </div>
)

