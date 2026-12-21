import { institutions } from '../institutions.js'

export default {
  id: 10,
  name: 'Kristian Kolthoff',
  slug: 'kolthoff',
  card: true,                 // business card at /network/member/<slug>
  prefix: 'Dr.',
  title: 'Postdoc',
  roleCategory: 'postdoc',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' }
  ],
  photo: '/members/kristian-kolthoff.webp',
  bio: [
    'Postdoc an der TU Clausthal.',
    'Postdoctoral researcher at TU Clausthal.'
  ],
  researchTopics: [],
  email: 'kristian.kolthoff@tu-clausthal.de',
  links: {
    scholar: 'https://scholar.google.com/citations?user=OJBv75IAAAAJ&hl=de'
  }
}
