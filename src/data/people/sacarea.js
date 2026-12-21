import { institutions } from '../institutions.js'

export default {
  id: 2,
  name: 'Christian Sacarea',
  slug: 'sacarea',
  card: false,                // no business card for now; links show beside the name instead
  prefix: 'Dr.',
  title: 'Professor',
  roleCategory: 'professor',
  affiliations: [
    { institution: institutions.UBB, department: 'Faculty of Mathematics and Computer Science' }
  ],
  photo: '/members/christian-sacarea.webp',
  bio: [
    'Professur an der Babeș-Bolyai-Universität mit Expertise in formalen Methoden und KI.',
    'Professor at Babeș-Bolyai University with expertise in formal methods and AI.'
  ],
  researchTopics: [],
  email: 'christian.sacarea@ubbcluj.ro',
  links: {
    scholar: 'https://scholar.google.com/citations?user=ciq4vzwAAAAJ&hl=en',
    website: 'https://math.ubbcluj.ro/~csacarea/wordpress/'
  }
}
