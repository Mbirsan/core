import { institutions } from '../institutions.js'

export default {
  id: 24,
  name: 'Kai Kunze',
  slug: 'kai-kunze',
  card: false,                // no business card for now; links show beside the name instead
  prefix: 'Prof. Dr.',
  title: 'Professor',
  roleCategory: 'professor',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Informatics' }
  ],
  photo: '/members/kai-kunze.webp',
  bio: [
    'Professur an der TU Clausthal für Wearable Computing, Eyewear Computing, Mensch-Computer-Interaktion und kognitive Erweiterung.',
    'Professor at TU Clausthal working on wearable computing, eyewear computing, human-computer interaction, and cognitive augmentation.'
  ],
  researchTopics: [],
  email: '',
  links: {
    website: 'https://kaikunze.de/',
    linkedin: 'https://www.linkedin.com/in/kaikunze/'
  }
}
