import { FaEnvelope, FaRegIdCard } from 'react-icons/fa'
import MemberLink from '../../../components/team/MemberLink'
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

const ICON_LINK = 'inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors'

// A person's two links: email and their business card, which carries the rest
// (Scholar, ORCID, LinkedIn, X, GitHub, website). Icons with a 32px hit area;
// colour comes from className.
export const MemberLinks = ({ member, className = '' }) => (
    <div className={`flex flex-wrap items-center gap-1 ${className}`}>
        {member.email && (
            <a href={`mailto:${member.email}`} aria-label={`${member.name}: Email`} title="Email" className={ICON_LINK}>
                <FaEnvelope size={15} />
            </a>
        )}
        <MemberLink slug={member.slug} aria-label={`${member.name}: Business card`} title="Business card" className={ICON_LINK}>
            <FaRegIdCard size={16} />
        </MemberLink>
    </div>
)

