import { institutions } from '../institutions.js'

export default {
  id: 9,
  name: 'Sascha Marton',
  slug: 'marton',
  card: false,                // no business card for now; links show beside the name instead
  prefix: 'Dr.',
  // Postdoc at TU Clausthal until he joined NVIDIA in November 2026; stays in
  // the network (see src/data/news.js, 'sascha-marton-nvidia'). The TU email
  // is dropped because the account goes with the position.
  title: 'Network member, NVIDIA',
  roleCategory: 'network_member',
  affiliations: [
    { institution: institutions.NVIDIA }
  ],
  photo: '/members/sascha-marton.webp',
  bio: [
    'Forscht bei NVIDIA an Foundation-Modellen für tabellarische Daten. Zuvor Postdoc in der CORE-Gruppe an der TU Clausthal.',
    'Researches tabular foundation models at NVIDIA. Former postdoc in the CORE group at TU Clausthal.'
  ],
  researchTopics: [],
  links: {
    scholar: 'https://scholar.google.com/citations?user=5PQJ3sEAAAAJ',
    github: 'https://github.com/s-marton',
    linkedin: 'https://de.linkedin.com/in/sascha-marton-phd-a19630185',
    website: 'https://s-marton.github.io'
  }
}
