import { institutions } from '../institutions.js'

export default {
  id: 13,
  name: 'Tobias Sesterhenn',
  slug: 'sesterhenn',
  card: true,                 // business card at /network/member/<slug>
  title: 'PhD Student',
  roleCategory: 'phd_student',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' }
  ],
  photo: '/members/tobias-sesterhenn.webp',
  bio: [
    'Promoviert an der TU Clausthal.',
    'PhD student at TU Clausthal.'
  ],
  researchTopics: [],
  email: 'tobias.sesterhenn@tu-clausthal.de',
  links: {}
}
