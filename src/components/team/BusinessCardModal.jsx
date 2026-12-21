import { useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FaTimes } from 'react-icons/fa'
import { getMemberBySlug, hasCard } from '../../data/team'
import { useLanguage } from '../../i18n/useLanguage'
import BusinessCard from './BusinessCard'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * A business card over the page it was opened from. App.jsx renders this only
 * when the location carries a `background` (see MemberLink); the page itself
 * stays mounted underneath. Closing goes back one step in history, so the
 * browser's Back button and this modal's close button do the same thing.
 */
const BusinessCardModal = () => {
  const { slug } = useParams()
  const member = getMemberBySlug(slug)
  const navigate = useNavigate()
  const { pick } = useLanguage()
  const panel = useRef(null)

  useEffect(() => {
    const opener = document.activeElement
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    panel.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') {
        navigate(-1)
        return
      }
      // Keep Tab inside the card while it is open.
      if (event.key !== 'Tab' || !panel.current) return
      const items = [...panel.current.querySelectorAll(FOCUSABLE)]
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [navigate])

  // A card opened from inside another card starts at its own top.
  useEffect(() => {
    panel.current?.scrollTo(0, 0)
  }, [slug])

  if (!hasCard(member)) return null
  const headingId = `card-${member.slug}`

  return (
    <div className="fixed inset-0 z-[80] flex items-stretch justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label={pick('Close the card', 'Karte schließen')}
        tabIndex={-1}
        onClick={() => navigate(-1)}
        className="absolute inset-0 cursor-default bg-slate-950/60 backdrop-blur-sm"
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        tabIndex={-1}
        className="relative w-full overflow-y-auto overscroll-contain bg-white px-5 pb-6 pt-14 shadow-2xl focus:outline-none sm:max-h-[88vh] sm:max-w-3xl sm:rounded-2xl sm:px-10 sm:pb-8 sm:pt-12"
      >
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label={pick('Close the card', 'Karte schließen')}
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <FaTimes className="h-4 w-4" aria-hidden="true" />
        </button>
        <BusinessCard member={member} headingId={headingId} />
      </div>
    </div>
  )
}

export default BusinessCardModal
