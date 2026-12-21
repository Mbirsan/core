import { institutions } from '../institutions.js'

export default {
  id: 15,
  name: 'Celina Homa',
  slug: 'homa',
  card: false,                // no business card for now; links show beside the name instead
  title: 'PhD Student (External)',
  roleCategory: 'phd_student',
  external: true,
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' }
  ],
  photo: '/members/celina-homa.webp',
  bio: [
    'Externe Promotion bei Mercedes-Benz.',
    'External PhD student at Mercedes-Benz.'
  ],
  researchTopics: [],
  email: '',
  links: {
    linkedin: 'https://www.linkedin.com/in/celina-homa-b00a29153/'
  }
}
