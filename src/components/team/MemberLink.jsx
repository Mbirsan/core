import { Link, useLocation } from 'react-router-dom'
import memberPath from '../../utils/memberPath'

/**
 * A link to a member's business card. Clicked on the site, the card opens as a
 * modal over the page the visitor is on: the link hands that page along as
 * `background` (App.jsx keeps rendering it under the modal). A card opened from
 * inside another card keeps the page that was under the first one.
 */
const MemberLink = ({ slug, children, ...props }) => {
  const location = useLocation()
  const background = location.state?.background ?? location
  return (
    <Link to={memberPath(slug)} state={{ background }} {...props}>
      {children}
    </Link>
  )
}

export default MemberLink
