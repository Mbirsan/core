import { institutions } from '../institutions.js'

export default {
  id: 16,
  name: 'Markus Herre',
  slug: 'herre',
  title: 'PhD Student',
  roleCategory: 'phd_student',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' }
  ],
  photo: '/members/markus-herre.webp',
  bio: [
    'Promoviert an der TU Clausthal.',
    'PhD student at TU Clausthal.'
  ],
  researchTopics: [],
  email: 'markus.herre@tu-clausthal.de',
  links: {
    scholar: 'https://scholar.google.de/citations?user=tRHay2QAAAAJ&hl=de',
    github: 'https://github.com/m-herre',
    linkedin: 'https://www.linkedin.com/in/markus-herre/',
    website: 'https://m-herre.github.io/'
  }
}
