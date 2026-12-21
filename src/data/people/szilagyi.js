import { institutions } from '../institutions.js'

export default {
  id: 5,
  name: 'David Szilagyi',
  slug: 'szilagyi',
  title: 'PhD Student',
  roleCategory: 'phd_student',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' },
    { institution: institutions.UBB, department: 'Faculty of Mathematics and Computer Science' }
  ],
  photo: '/members/david-szilagyi.webp',
  bio: [
    'Promoviert zu autonomem Fahren und verkörperter Robotik.',
    'PhD student working on autonomous driving and embodied robotics.'
  ],
  researchTopics: [],
  email: 'david.szilagyi@tu-clausthal.de',
  links: {
    scholar: 'https://scholar.google.com/citations?user=YAvZ-WoAAAAJ&hl=en',
    github: 'https://github.com/davszi',
    linkedin: 'https://www.linkedin.com/in/david-t-szilagyi/'
  },
  coreLabsLead: {
    labName: 'Physical AI Lab',
    role: 'TUC & UBB Operations',
    researchFocus: ['Physical AI', 'Embodied AI', 'Locomanipulation', 'Imitation Learning'],
    shortDescription: 'Leading operations fostering collaboration on autonomous systems and embodied robotics.',
    selectedPublications: []
  }
}
