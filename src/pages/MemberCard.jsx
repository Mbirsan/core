import { Link, Navigate, useParams } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import BusinessCard from '../components/team/BusinessCard'
import { getMemberBySlug, hasCard } from '../data/team'
import { useLanguage } from '../i18n/useLanguage'

/**
 * A member's business card on its own page: what a visitor sees who follows a
 * card's address from outside the site (a profile, a mail signature). Clicked
 * on the site, the same card opens as a modal instead (BusinessCardModal).
 */
const MemberCard = () => {
  const { slug } = useParams()
  const { pick } = useLanguage()
  const member = getMemberBySlug(slug)
  if (!hasCard(member)) return <Navigate to="/#team" replace />

  return (
    <div className="bg-slate-50 px-4 pb-16 pt-[5.5rem] sm:px-6 sm:pt-28 lg:pt-36">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-8 shadow-sm sm:px-10 sm:py-10">
          <BusinessCard member={member} headingId={`card-${member.slug}`} />
        </div>
        <Link to="/#team" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary-700 hover:text-primary-800">
          <FaArrowLeft className="h-3 w-3" aria-hidden="true" />
          {pick('See the whole team', 'Das ganze Team ansehen')}
        </Link>
      </div>
    </div>
  )
}

export default MemberCard
