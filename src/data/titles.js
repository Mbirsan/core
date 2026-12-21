// A member's `title` from src/data/people, as [German, English]. Titles not
// listed here are shown as written in both languages.
const TITLES = {
  Professor: ['Professur', 'Professor'],
  'Asst. Professor': ['Juniorprofessur', 'Assistant professor'],
  Lecturer: ['Lehre', 'Lecturer'],
  Postdoc: ['Postdoc', 'Postdoc'],
  'PhD Student': ['Doktorand:in', 'PhD student'],
  'PhD Student (External)': ['Externe Promotion', 'External PhD student'],
  'Research Assistant': ['Wiss. Hilfskraft', 'Research assistant'],
  'Student Assistant': ['Studentische Hilfskraft', 'Student assistant'],
  'Administrative Assistant': ['Sekretariat', 'Administrative assistant'],
  'IT Specialist': ['IT', 'IT specialist'],
  'Network member, NVIDIA': ['Netzwerkmitglied, NVIDIA', 'Network member, NVIDIA'],
}

export const titleLabel = (member) => TITLES[member.title] ?? [member.title, member.title]
