import { Link, useLocation } from 'react-router-dom'
import { getMemberBySlug, hasCard } from '../../data/team'
import memberPath from '../../utils/memberPath'

/**
 * A link to a member's business card. Clicked on the site, the card opens as a
 * modal over the page the visitor is on: the link hands that page along as
 * `background` (App.jsx keeps rendering it under the modal). A card opened from
 * inside another card keeps the page that was under the first one.
 *
 * A member without a card (`card: false`) gets no link: the children are shown
 * as they are, in a span with the same className.
 */
const MemberLink = ({ slug, children, className, ...props }) => {
  const location = useLocation()
  if (!hasCard(getMemberBySlug(slug))) return <span className={className}>{children}</span>
  const background = location.state?.background ?? location
  return (
    <Link to={memberPath(slug)} state={{ background }} className={className} {...props}>
      {children}
    </Link>
  )
}

export default MemberLink
