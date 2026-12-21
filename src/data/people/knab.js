import { institutions } from '../institutions.js'

export default {
  id: 7,
  name: 'Patrick Knab',
  slug: 'knab',
  title: 'PhD Student',
  roleCategory: 'phd_student',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' }
  ],
  photo: '/members/patrick-knab.webp',
  bio: [
    'Im dritten Promotionsjahr mit Schwerpunkt auf Computer Vision und erklärbarer KI. Erforscht, wie Foundation-Modelle domänenspezifische visuelle Konzepte ableiten können, um neuronale Netze transparenter und interpretierbarer zu machen.',
    'Third-year PhD candidate focusing on Computer Vision and Explainable AI. Research explores how foundation models can derive domain-specific visual concepts to enhance neural network transparency and interpretability.'
  ],
  researchTopics: [],
  email: 'patrick.knab@tu-clausthal.de',
  links: {
    scholar: 'https://scholar.google.com/citations?user=pzg1sbgAAAAJ',
    github: 'https://github.com/patrick-knab',
    x: 'https://twitter.com/p_knab',
    linkedin: 'https://www.linkedin.com/in/patrick-knab-4396261b4',
    website: 'https://patrick-knab.github.io'
  },
  coreLabsLead: {
    labName: 'Perception Lab',
    role: 'Multimodal Methods Lead',
    researchFocus: ['Multimodal Learning', 'Vision-Language Models', 'Cross-Modal Reasoning'],
    shortDescription: 'Developing multimodal methods that fuse visual and language information to improve model robustness, generalization, and reasoning across diverse real-world tasks.',
    selectedPublications: []
  }
}
