import { institutions } from '../institutions.js'

export default {
  id: 8,
  name: 'Tim Grams',
  slug: 'grams',
  card: true,                 // business card at /network/member/<slug>
  title: 'PhD Student',
  roleCategory: 'phd_student',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' }
  ],
  photo: '/members/tim-grams.webp',
  bio: [
    'Promoviert zu Reinforcement Learning und Entscheidungssystemen.',
    'PhD student researching reinforcement learning and decision-making systems.'
  ],
  researchTopics: [],
  email: 'tim.grams@tu-clausthal.de',
  links: {
    scholar: 'https://scholar.google.com/citations?user=fs_6twkAAAAJ&hl=de'
  },
  coreLabsLead: {
    labName: 'RL Lab',
    role: 'Policy Learning Lead',
    researchFocus: ['Reinforcement Learning', 'Imitation Learning', 'LLMs', 'Self-play'],
    shortDescription: 'Researching Reinforcement Learning, Large Language Models, and Self-play algorithms for autonomous decision-making.',
    selectedPublications: []
  }
}
