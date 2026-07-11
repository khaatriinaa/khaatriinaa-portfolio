/* ------------------------------------------------------------------
   Edit everything in this file to make the template yours.
------------------------------------------------------------------- */

export const site = {
  brand: 'KhatDev',
  name: 'Khat',
  role: "I'M A WEB DEVELOPER",
  headlineIntro: "Hi, I'm",
  headlineRest: 'I build things for the web.',
  blurb:
    'A passionate web developer specializing in building exceptional digital experiences with modern technologies.',
  email: 'hello@khat.dev',
  phone: '+63 900 000 0000',
  location: 'Batangas, Philippines',
  resumeUrl: '#', // link your CV / resume file here
  socials: [
    { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/', icon: 'linkedin' },
    { label: 'Twitter', href: 'https://twitter.com/', icon: 'twitter' },
    { label: 'Instagram', href: 'https://instagram.com/', icon: 'instagram' },
  ],
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const stats = [
  { value: '4+', label: 'Years Experience', icon: 'calendar' },
  { value: '50+', label: 'Projects Completed', icon: 'code' },
  { value: '30+', label: 'Happy Clients', icon: 'smile' },
  { value: '100%', label: 'Client Satisfaction', icon: 'shield' },
]

export const aboutParagraphs = [
  'With 4+ years of experience in web development, I help businesses and individuals bring their ideas to life through clean, efficient, and user-friendly code.',
  'I enjoy working across the whole stack — from pixel-perfect interfaces to the APIs and databases behind them — and I care deeply about performance, accessibility, and developer experience.',
]

export interface Skill {
  name: string
  level: number // 0–100
  color: string // brand color of the technology
  short: string // 1–2 letter mark shown in the icon chip
}

export const skills: Skill[] = [
  { name: 'HTML', level: 95, color: '#e34f26', short: 'H' },
  { name: 'CSS', level: 90, color: '#1572b6', short: 'C' },
  { name: 'JavaScript', level: 90, color: '#f7df1e', short: 'JS' },
  { name: 'TypeScript', level: 85, color: '#3178c6', short: 'TS' },
  { name: 'React.js', level: 85, color: '#61dafb', short: 'R' },
  { name: 'Next.js', level: 80, color: '#ffffff', short: 'N' },
  { name: 'Tailwind CSS', level: 90, color: '#38bdf8', short: 'T' },
  { name: 'Node.js', level: 80, color: '#83cd29', short: 'N' },
  { name: 'Git', level: 85, color: '#f05033', short: 'G' },
]

export interface Project {
  index: string
  title: string
  description: string
  tags: string[]
  href: string
  /** CSS gradient used for the preview thumbnail — swap for an <img> if you have screenshots */
  gradient: string
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with modern UI/UX.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    href: '#',
    gradient: 'linear-gradient(135deg, #1b1038 0%, #4c2a9e 55%, #7c5dfa 100%)',
  },
  {
    index: '02',
    title: 'Task Management App',
    description: 'Collaborative task management application.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    href: '#',
    gradient: 'linear-gradient(135deg, #101b38 0%, #24449e 55%, #4f7dfa 100%)',
  },
  {
    index: '03',
    title: 'Crypto Dashboard',
    description: 'Real-time cryptocurrency tracking dashboard.',
    tags: ['React', 'Charts', 'REST API'],
    href: '#',
    gradient: 'linear-gradient(135deg, #0d2430 0%, #0e5e63 55%, #22c1a8 100%)',
  },
]

export const testimonial = {
  quote:
    'Khat is an exceptional developer who delivers high-quality work on time. Great attention to detail and outstanding problem-solving skills.',
  author: 'Sarah Johnson',
  role: 'CEO, TechStart',
}
