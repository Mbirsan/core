import { institutions } from '../institutions.js'

export default {
  id: 1,
  name: 'Christian Bartelt',
  slug: 'bartelt',
  card: false,                // no business card for now; links show beside the name instead
  prefix: 'Prof. Dr.',
  title: 'Professor',
  roleCategory: 'professor',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' }
  ],
  photo: '/members/christian-bartelt.webp',
  bio: [
    'Leitet eine Forschungsgruppe an der TU Clausthal mit Schwerpunkt auf KI und autonomen Systemen.',
    'Group leader at TU Clausthal focusing on AI and autonomous systems research.'
  ],
  researchTopics: [],
  email: 'bartelt@isse.tu-clausthal.de',
  links: {
    scholar: 'https://scholar.google.de/citations?user=9FcF1gwAAAAJ&hl=de'
  }
}
