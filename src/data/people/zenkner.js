import { institutions } from '../institutions.js'

export default {
  id: 12,
  name: 'Janis Zenkner',
  slug: 'zenkner',
  card: true,                 // business card at /network/member/<slug>
  title: 'PhD Student',
  roleCategory: 'phd_student',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' }
  ],
  photo: '/members/janis-zenkner.webp',
  bio: [
    'Promoviert an der TU Clausthal.',
    'PhD student at TU Clausthal.'
  ],
  researchTopics: [],
  email: 'janis.zenkner@tu-clausthal.de',
  links: {
    scholar: 'https://scholar.google.de/citations?user=beX-uhUAAAAJ'
  }
}
