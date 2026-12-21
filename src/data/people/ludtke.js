import { institutions } from '../institutions.js'

export default {
  id: 4,
  name: 'Stefan Lüdtke',
  slug: 'ludtke',
  card: false,                // no business card for now; links show beside the name instead
  prefix: 'Prof. Dr.',
  title: 'Asst. Professor',
  roleCategory: 'assistant_professor',
  affiliations: [
    { institution: institutions.ROSTOCK, department: 'Institute for Visual and Analytic Computing' }
  ],
  photo: '/members/stefan-luedtke.webp',
  bio: [
    'Juniorprofessur an der Universität Rostock.',
    'Assistant Professor at the University of Rostock.'
  ],
  researchTopics: [],
  email: 'stefan.luedtke@uni-rostock.de',
  links: {
    scholar: 'https://scholar.google.de/citations?user=DxgfRiQAAAAJ&hl=en',
    website: 'https://www.mds-lab.de/people/stefan-ludtke/'
  }
}
