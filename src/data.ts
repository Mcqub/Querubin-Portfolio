// All editable content lives here.

export const sections = [
  { id: 'home', nav: 'Home', node: 'HOME', say: 'Welcome, traveler!' },
  { id: 'about', nav: 'About', node: 'ABOUT', say: 'Checking my stats...' },
  { id: 'projects', nav: 'Projects', node: 'QUESTS', say: 'Quest log opened!' },
  { id: 'contact', nav: 'Contacts', node: 'CONTACT', say: 'Send me a message!' },
] as const

export const profile = {
  name: 'Maria Celeste Querubin M. San Juan',
  shortName: 'Querubin',
  role: 'Information Technology Student',
  intro:
    'A motivated Information Technology student eager to gain hands-on experience, contribute to projects, and grow in a professional environment.',
  bio: [
    "I'm currently a fourth-year Information Technology student who is still learning and discovering the many possibilities of technology. I enjoy exploring new ideas, experimenting with different technologies, and finding ways to turn what I learn into something useful.",
    'I may still have a lot to learn, but I see every project, challenge, and experience as an opportunity to improve my skills, broaden my knowledge, and grow at my own pace as a developer.',
  ],
  facts: [
    ['Class', 'Developer'],
    ['Guild', 'Polytechnic University of the Philippines (Quezon City Campus)'],
    ['Current quest', 'Internship search'],
  ],
}

/** Put your resume in public/ and write its file name here, e.g. 'resume.pdf' */
export const resume: string = ''

/** `image` is optional: a picture inside public/certificates/ */
export const certificates: { title: string; issuer: string; date?: string; image?: string }[] = [
  { title: 'Foundations Skills Certification', issuer: 'Certificate of Completion · mabl University', image: 'mabl-foundations.png' },
]

/** level is 0 to 100 */
export const skills = [
  { name: 'HTML & CSS', level: 85 },
  { name: 'JavaScript', level: 75 },
  { name: 'React', level: 65 },
  { name: 'Python (Tkinter)', level: 80 },
  { name: 'SQL', level: 70 },
]

export const tools = ['Git', 'GitHub', 'Figma', 'VS Code', 'Tailwind']

export interface Project {
  name: string
  /** 1 = easy, 2 = medium, 3 = hard */
  difficulty: 1 | 2 | 3
  problem?: string
  solution?: string
  tags: string[]
  /** Leave out until you have a link: the button then says "Coming soon" */
  demo?: string
  repo?: string
}

export const projects: Project[] = [
  {
    name: 'Intara',
    difficulty: 2,
    problem: 'Tourists in Intramuros often have difficulty finding reliable information about its attractions, routes, and responsible tourism practices.',
    solution:
      'A mobile application that offers maps and navigation, cultural information, travel tips, emergency hotlines, and reviews to promote responsible tourism.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Kotlin', 'REST API'],
  },
  {
    name: 'Admin Intara',
    difficulty: 2,
    problem:
      'Tourism admins need a more efficient way to maintain destination information and monitor inappropriate reviews.',
    solution:
      'A web application that centralizes destination management and automatically detects suspicious reviews for admin review and approval.',
    tags: ['React', 'TypeScript', 'Tailwind', 'CSS', 'Firebase'],
  },
  {
    name: 'Booking Management System (BMS)',
    difficulty: 3,
    problem: 'Truck bookings and trips were hard to track and coordinate manually.',
    solution: 'A web and mobile system that handles booking, dispatch, trip completion and reports in one place.',
    tags: ['React', 'React Native', 'Nest JS', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'VoiceNote',
    difficulty: 1,
    problem: 'Users require a more efficient means of recording ideas and information without relying solely on manual typing.',
    solution:
      'A mobile application that converts speech into text and generates AI-powered summaries, while allowing users to search, edit, copy, and download their notes.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Kotlin', 'REST API'],
  },
  {
    name: 'C-Guro',
    difficulty: 1,
    problem: 'Beginners find C programming concepts such as syntax, arrays, and loops difficult to understand and practice effectively.',
    solution:
      'A mobile application that reinforces C programming through interactive quizzes, instant feedback, and progress tracking in a simple, engaging interface.',
    tags: ['Flutter', 'Dart', 'Supabase', 'Kotlin', 'REST API'],
  },
]

export const contact = {
  email: 'querubinsanjuan4890@gmail.com',
  /** Optional form service URL. Empty: the form opens the visitor's email app. */
  endpoint: '',
  links: [
    {
      label: 'LINKEDIN',
      text: 'linkedin.com/in/maria-celeste-querubin-san-juan',
      url: 'https://www.linkedin.com/in/maria-celeste-querubin-san-juan',
    },
    { label: 'GITHUB', text: 'github.com/Mcqub', url: 'https://github.com/Mcqub' },
  ],
}
