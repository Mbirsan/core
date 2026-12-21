import { institutions } from '../institutions.js'

export default {
  id: 19,
  name: 'Daniel Wulff',
  slug: 'wulff',
  card: false,                // no business card for now; links show beside the name instead
  prefix: 'Dr.',
  title: 'Postdoc',
  roleCategory: 'postdoc',
  affiliations: [
    { institution: institutions.ROSTOCK, department: 'Institute for Visual and Analytic Computing' }
  ],
  photo: '/members/daniel-wulff.webp',
  bio: [
    'Postdoc an der Universität Rostock.',
    'Postdoctoral researcher at the University of Rostock.'
  ],
  researchTopics: [],
  email: 'd.wulff@uni-rostock.de',
  links: {
    scholar: 'https://scholar.google.de/citations?hl=de&user=y4TS8SoAAAAJ'
  }
}
