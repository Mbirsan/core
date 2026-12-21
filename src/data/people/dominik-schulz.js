import { institutions } from '../institutions.js'

export default {
  id: 25,
  name: 'Dominik Schulz',
  slug: 'dominik-schulz',
  card: false,                // no business card for now; links show beside the name instead
  title: 'PhD Student',
  roleCategory: 'phd_student',
  affiliations: [
    { institution: institutions.TUC, department: 'Human-Centered Information Systems' }
  ],
  photo: '/members/dominik-schulz.webp',
  bio: [
    'Promoviert an der TU Clausthal mit Schwerpunkt auf menschzentrierten Informationssystemen und digitalen Schnittstellen.',
    'PhD student at Clausthal University of Technology focusing on human-centered information systems and digital interfaces.'
  ],
  researchTopics: [],
  email: 'dominik.schulz@tu-clausthal.de',
  links: {
    scholar: 'https://scholar.google.com/citations?hl=en&user=_4HOPvQAAAAJ&view_op=list_works&sortby=pubdate',
    linkedin: 'https://www.linkedin.com/in/dominikschulz/'
  }
}
