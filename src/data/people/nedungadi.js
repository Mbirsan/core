import { institutions } from '../institutions.js'

export default {
  id: 6,
  name: 'Ashwin Nedungadi',
  slug: 'nedungadi',
  card: false,                // no business card for now; links show beside the name instead
  title: 'PhD Student',
  roleCategory: 'phd_student',
  affiliations: [
    { institution: institutions.ROSTOCK, department: 'Institute for Visual and Analytic Computing' }
  ],
  photo: '/members/ashwin-nedungadi.webp',
  bio: [
    'Promoviert zu egozentrischem Sehen und Computer Vision.',
    'PhD student specializing in egocentric vision and computer vision.'
  ],
  researchTopics: [],
  email: '',
  links: {
    scholar: 'https://scholar.google.com/citations?user=HD26ITEAAAAJ&hl=en'
  },
  coreLabsLead: {
    labName: 'Rostock Lab',
    role: 'Rostock Operations',
    researchFocus: ['Multi-Modal Perception', 'Spatial Reasoning', 'Robot Learning'],
    shortDescription: 'Leading robotics research at Rostock focusing on multi-modal egocentric perception, spatial reasoning, and robot learning.',
    selectedPublications: []
  }
}
