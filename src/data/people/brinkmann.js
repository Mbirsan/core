import { institutions } from '../institutions.js'

export default {
  id: 11,
  name: 'Jannik Brinkmann',
  slug: 'brinkmann',
  title: 'PhD Student',
  roleCategory: 'phd_student',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' }
  ],
  photo: '/members/jannik-brinkmann.webp',
  bio: [
    'Promoviert an der TU Clausthal.',
    'PhD student at TU Clausthal.'
  ],
  researchTopics: [],
  email: 'jannik.brinkmann@tu-clausthal.de',
  links: {
    scholar: 'https://scholar.google.com/citations?hl=en&user=YtdTeaMAAAAJ',
    github: 'https://github.com/jannik-brinkmann',
    website: 'https://jannik-brinkmann.github.io/'
  }
}
