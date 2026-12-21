import { institutions } from '../institutions.js'

export default {
  id: 5,
  name: 'David Szilagyi',
  slug: 'szilagyi',
  card: true,                 // business card at /network/member/<slug>
  title: 'PhD Student',
  roleCategory: 'phd_student',
  affiliations: [
    { institution: institutions.TUC, department: 'Institute for Software and Systems Engineering' },
    { institution: institutions.UBB, department: 'Faculty of Mathematics and Computer Science' }
  ],
  photo: '/members/david-szilagyi.webp',
  bio: [
    'Ich forsche an kognitiver Robotik mit den Schwerpunkten Anpassung, Sicherheit und Echtzeitsysteme. Ich untersuche, wie Roboter gelernte Fähigkeiten auf einen neuen Körper oder auf eine neue Aufgabe mit demselben Körper übertragen, und wie sie die physikalischen Folgen ihres Handelns verstehen: was sich mitbewegt, umfällt oder kaputtgeht, wenn sie ein Objekt schieben oder ziehen, damit sie weder Menschen verletzen noch ihre Umgebung beschädigen. Außerdem arbeite ich daran, die Reaktionszeiten zu garantieren, die solche Systeme auf echten Robotern brauchen.',
    'I work on cognitive robotics, focusing on adaptation, safety and real-time systems. I study how robots transfer learned skills to a new body, or to a new task on the same body, and how they can understand the physical consequences of their actions: what else moves, falls or breaks when they push or pull an object, so that they neither hurt people nor damage their surroundings. I also work on guaranteeing the reaction times these systems need on real robots.'
  ],
  researchTopics: [
    ['Kognitive Robotik', 'Cognitive Robotics'],
    ['Übertragung zwischen Roboterkörpern', 'Cross-Embodiment Transfer'],
    ['Kausales physikalisches Schließen', 'Causal Physical Reasoning'],
    ['Sichere Roboterinteraktion', 'Safe Robot Interaction'],
    ['Echtzeitsysteme', 'Real-Time Systems']
  ],
  email: 'david.szilagyi@tu-clausthal.de',
  links: {
    scholar: 'https://scholar.google.com/citations?user=YAvZ-WoAAAAJ&hl=en',
    orcid: 'https://orcid.org/0009-0002-6005-445X',
    linkedin: 'https://www.linkedin.com/in/david-t-szilagyi/',
    github: 'https://github.com/davszi'
  },
  coreLabsLead: {
    labName: 'Physical AI Lab',
    role: 'TUC & UBB Operations',
    researchFocus: ['Physical AI', 'Embodied AI', 'Locomanipulation', 'Imitation Learning'],
    shortDescription: 'Leading operations fostering collaboration on autonomous systems and embodied robotics.',
    selectedPublications: []
  }
}
