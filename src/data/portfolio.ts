// All personal content lives here. Edit this file to update the site.
// (The page title and social preview tags are in index.html.)

export const profile = {
  name: 'Himanshu Sharma',
  initials: 'HS',
  headline: 'Computer Science Student | Full-Stack Developer | AI Researcher',
  intro: 'I build full-stack web applications with React and Express, and research applied AI.',
  badge: 'TCS Ninja Offer Holder', // set to '' to hide
  location: 'India',
  email: 'himanshusharma13805@gmail.com',
  github: 'https://github.com/himanshu-130',
  linkedin: 'https://www.linkedin.com/in/himanshu-sharma-a2962028b',
  resume: '/resume.pdf',
  university: 'Chandigarh University',
  years: '2023–2027',
}

export const about =
  'Computer Science student at Chandigarh University (2023-2027) who builds full-stack web applications with React and Express, and researches applied AI. Co-author of two IEEE conference publications on AI-based air pollution prediction. Solved 100+ DSA problems on GeeksforGeeks and provided peer tutoring in Python and Data Structures.'

export const stats = [
  { value: '2', label: 'IEEE publications' },
  { value: '100+', label: 'DSA problems' },
  { value: '5', label: 'Projects' },
]

export const skills = [
  { group: 'Languages', items: ['C++', 'Java', 'Python', 'JavaScript', 'SQL'] },
  { group: 'Frontend', items: ['HTML', 'CSS', 'React.js', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express.js'] },
  { group: 'Database', items: ['MySQL'] },
  { group: 'Core', items: ['DSA', 'OOP', 'DBMS', 'REST APIs'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
]

export const marquee = [
  'React.js', 'Node.js', 'Express.js', 'Python', 'Java', 'C++',
  'JavaScript', 'SQL', 'Tailwind CSS', 'MySQL', 'REST APIs', 'DSA',
]

export type ProjectIcon = 'grievance' | 'debate' | 'chat' | 'research' | 'music'

export const projects: {
  title: string
  icon: ProjectIcon
  tag?: string
  stack: string[]
  description: string
}[] = [
  {
    title: 'Grievance Redressal System',
    icon: 'grievance',
    stack: ['React', 'Express.js', 'Tailwind CSS'],
    description:
      'Full-stack grievance management platform with complaint registration, status tracking, and administrative complaint management.',
  },
  {
    title: 'AI Debate Arena',
    icon: 'debate',
    stack: ['React', 'Tailwind CSS', 'JavaScript'],
    description:
      'AI-powered debate platform where users generate debates on selected topics, with responsive interfaces and AI integration for debate generation.',
  },
  {
    title: 'Java Client-Server Chat Application',
    icon: 'chat',
    stack: ['Java', 'Socket Programming', 'TCP/IP'],
    description:
      'Real-time chat application using Java sockets and I/O streams for client-server message exchange.',
  },
  {
    title: 'Sentence-Level Hallucination Detection in RAG',
    icon: 'research',
    tag: 'Research project · unpublished',
    stack: ['Python', 'RAG', 'NLP'],
    description:
      'Research on semantic grounding over the RAGTruth dataset to detect unsupported sentences in RAG answers.',
  },
  {
    title: 'Music Streaming Web App',
    icon: 'music',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express'],
    description:
      'Music app with song search, catalogue browsing, album artwork, 30-second previews and playback controls. API key stays server-side behind an Express proxy.',
  },
]

export const publicationVenue = 'IEEE ICEECT 2024'

export const publications = [
  {
    title: 'Minimizing Air Pollution Using Artificial Intelligence',
    doi: '10.1109/ICEECT61758.2024.10739165',
  },
  {
    title: 'Air Pollution Prediction Systems in City Highways Using Artificial Intelligence',
    doi: '10.1109/ICEECT61758.2024.10739234',
  },
]

export const certifications = [
  { title: 'NPTEL Cloud Computing (12 Weeks)', issuer: 'IIT Kharagpur' },
  { title: 'Spring and Angular Full Stack Developer', issuer: 'Infosys Springboard' },
  { title: 'Data Structures and Algorithms Using Java', issuer: 'Infosys Springboard' },
  { title: 'Database and SQL', issuer: 'Infosys Springboard' },
]

export const achievements = [
  'Cleared Phase 1 of Linnovatio Hackathon, Chandigarh University',
  'Solved 100+ DSA problems on GeeksforGeeks',
  'Peer tutoring in Python and Data Structures',
  'Co-authored 2 IEEE conference publications',
]

export const education = {
  school: 'Chandigarh University',
  degree: 'Bachelor of Engineering, Computer Science and Engineering',
  years: '2023–2027',
  score: 'CGPA 7.21/10',
  coursework: ['Data Structures and Algorithms', 'OOP', 'DBMS', 'Web Development'],
}
