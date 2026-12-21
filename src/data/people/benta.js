import { institutions } from '../institutions.js'

export default {
  id: 3,
  name: 'Kuderna Iulian Benţa',
  slug: 'benta',
  card: false,                // no business card for now; links show beside the name instead
  prefix: 'Dr. Ing.',
  title: 'Lecturer',
  roleCategory: 'lecturer',
  affiliations: [
    { institution: institutions.UBB, department: 'Faculty of Mathematics and Computer Science' }
  ],
  photo: '/members/iulian-benta.webp',
  bio: [
    'Lehrt an der UBB.',
    'Lecturer at UBB.'
  ],
  researchTopics: [],
  email: 'kuderna.benta@ubbcluj.ro',
  links: {
    scholar: 'https://scholar.google.com/citations?user=iSQpE0YAAAAJ&hl=ro'
  }
}
