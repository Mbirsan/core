export { institutions } from './institutions.js'
import { people } from './people/index.js'

// Every member has their own file in ./people; ./people/index.js lists them in display
// order (CORE Network grid, CORE Labs, /tuc). Members marked `external: true` are moved
// to the end of their role group by externalsLast() below, so externals always come last.
const members = people

const externalsLast = (list) => {
  const out = list.filter((m) => !m.external)
  for (const ext of list.filter((m) => m.external)) {
    const lastOfRole = out.findLastIndex((m) => m.roleCategory === ext.roleCategory)
    out.splice(lastOfRole === -1 ? out.length : lastOfRole + 1, 0, ext)
  }
  return out
}

export const teamMembers = externalsLast(members)

// Helper functions

/**
 * Get all CORE Labs Leads (members with coreLabsLead property)
 */
export const getCoreLabsLeads = () => {
  return teamMembers.filter(member => member.coreLabsLead)
}

/**
 * Get all network members (everyone in teamMembers)
 */
export const getNetworkMembers = () => {
  return teamMembers
}

/**
 * Get members by role category
 */
export const getMembersByRole = (roleCategory) => {
  return teamMembers.filter(member => member.roleCategory === roleCategory)
}

/**
 * Get members grouped by role category
 */
export const getMembersGroupedByRole = () => {
  return {
    professors: [
      ...getMembersByRole('professor'),
      ...getMembersByRole('lecturer'),
      ...getMembersByRole('assistant_professor')
    ],
    postdocs: getMembersByRole('postdoc'),
    phdStudents: getMembersByRole('phd_student'),
    researchers: getMembersByRole('researcher'),
    researchAssistants: getMembersByRole('research_assistant'),
    staff: getMembersByRole('staff'),
    supportStaff: getMembersByRole('support_staff')
  }
}

/**
 * Get members affiliated with a specific institution shortName (e.g. 'TUC').
 */
export const getMembersByInstitution = (shortName) => {
  return teamMembers.filter(m => m.affiliations.some(a => a.institution.shortName === shortName))
}

/**
 * Whether a member has a business card at /network/member/<slug>. Only a person
 * file with `card: true` has one; without it there is no page, and nothing links
 * to one. New members start without.
 */
export const hasCard = (member) => member?.card === true

/**
 * Look up a member by slug.
 */
export const getMemberBySlug = (slug) => {
  return teamMembers.find(m => m.slug === slug) || null
}
