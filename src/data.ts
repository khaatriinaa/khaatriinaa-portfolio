/* ------------------------------------------------------------------
   Edit everything in this file to make the template yours.
------------------------------------------------------------------- */

export const site = {
  brand: 'khaatriinaa',
  name: 'Khat',
  fullName: 'Khatrina Joice Gonzales',
  role: 'ASPIRING SOFTWARE ENGINEER',
  headlineIntro: "Hi, I'm",
  headlineRest: 'I build things for the web and beyond.',
  blurb:
    'A Computer Science student who builds user-centered web and mobile apps — hands-on with React and Next.js on the front end, Node.js and Supabase on the back, and currently exploring Python for data science.',
  email: 'khatrinagonzales4@gmail.com',
  phone: '+63 947 108 7482',
  location: 'Catandala, Ibaan, Batangas',
  resumeUrl: '/Gonzales_Resume.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/khaatriinaa', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/khaatriinaa', icon: 'linkedin' },
    { label: 'Twitter', href: 'https://x.com/khaatriinaa', icon: 'twitter' },
    { label: 'Instagram', href: 'https://www.instagram.com/khatrinajoice/', icon: 'instagram' },
  ],
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const stats = [
  { value: '10+', label: 'Projects Built', icon: 'code' },
  { value: '10+', label: 'DataCamp Courses', icon: 'shield' },
  { value: '8+', label: 'Seminars Attended', icon: 'calendar' },
  { value: '15+', label: 'Tools & Technologies', icon: 'smile' },
]

export const aboutParagraphs = [
  "I'm a Computer Science student with hands-on experience building web and mobile applications — from pixel-perfect front-ends in React and Next.js to back-ends powered by Node.js and Supabase.",
  "I care about building user-centered products, and I'm currently expanding into Python for data science while exploring how AI can make applications smarter and more personalized.",
]

export interface Skill {
  name: string
  level: number // 0–100
  color: string // brand color of the technology
  short: string // 1–2 letter mark shown in the icon chip
}

export const skills: Skill[] = [
  { name: 'JavaScript', level: 85, color: '#f7df1e', short: 'JS' },
  { name: 'TypeScript', level: 80, color: '#3178c6', short: 'TS' },
  { name: 'React', level: 85, color: '#61dafb', short: 'R' },
  { name: 'Next.js', level: 80, color: '#ffffff', short: 'N' },
  { name: 'Tailwind CSS', level: 80, color: '#38bdf8', short: 'T' },
  { name: 'Node.js', level: 70, color: '#83cd29', short: 'N' },
  { name: 'Supabase', level: 75, color: '#3ecf8e', short: 'S' },
  { name: 'Python', level: 60, color: '#3776ab', short: 'Py' },
  { name: 'Git', level: 80, color: '#f05033', short: 'G' },
]

export interface SkillCategory {
  title: string
  items: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'React', level: 85, color: '#61dafb', short: 'R' },
      { name: 'Next.js', level: 80, color: '#ffffff', short: 'N' },
      { name: 'TypeScript', level: 80, color: '#3178c6', short: 'TS' },
      { name: 'Tailwind CSS', level: 80, color: '#38bdf8', short: 'T' },
      { name: 'HTML', level: 85, color: '#e34f26', short: 'H' },
      { name: 'CSS', level: 80, color: '#1572b6', short: 'C' },
      { name: 'JavaScript', level: 85, color: '#f7df1e', short: 'JS' },
    ],
  },
  {
    title: 'Backend & DB',
    items: [
      { name: 'Node.js', level: 70, color: '#83cd29', short: 'N' },
      { name: 'Express', level: 65, color: '#9aa0bb', short: 'Ex' },
      { name: 'Supabase', level: 75, color: '#3ecf8e', short: 'S' },
      { name: 'PostgreSQL', level: 60, color: '#336791', short: 'Pg' },
      { name: 'Railway', level: 55, color: '#a855f7', short: 'Ry' },
    ],
  },
  {
    title: 'Mobile',
    items: [{ name: 'React Native (Expo)', level: 70, color: '#61dafb', short: 'RN' }],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git & GitHub', level: 80, color: '#f05033', short: 'G' },
      { name: 'Figma', level: 70, color: '#a259ff', short: 'Fg' },
      { name: 'VS Code', level: 80, color: '#007acc', short: 'VS' },
    ],
  },
  {
    title: 'Dev Workflow',
    items: [
      { name: 'Claude', level: 90, color: '#da7756', short: 'Cl' },
      { name: 'ChatGPT', level: 85, color: '#10a37f', short: 'Ch' },
      { name: 'GitHub Copilot', level: 80, color: '#8957e5', short: 'Co' },
      { name: 'Gemini', level: 75, color: '#4285f4', short: 'Ge' },
      { name: 'Vercel', level: 70, color: '#ffffff', short: 'V' },
    ],
  },
]

export interface Project {
  index: string
  title: string
  description: string
  tags: string[]
  githubUrl: string
  /** Leave empty for projects with no deployed/live version (e.g. mobile-only apps) */
  liveUrl: string
  /** CSS gradient used for the preview thumbnail — swap for an <img> if you have screenshots */
  gradient: string
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'Lasallia',
    description:
      "AI-powered hybrid rule-based and NLP-driven library assistant with personalized, content-based book recommendations and a real-time catalog, built for our university's Learning Resource Center.",
    tags: ['Next.js', 'TypeScript', 'Supabase', 'OpenAI', 'Python', 'FastAPI', 'Tailwind CSS'],
    githubUrl: 'https://github.com/shanaczane/lasallia',
    liveUrl: 'https://lasallia.vercel.app/login',
    gradient: 'linear-gradient(135deg, #1b1038 0%, #4c2a9e 55%, #7c5dfa 100%)',
  },
  {
    index: '02',
    title: 'Fursure',
    description:
      'A web platform connecting pet owners with trusted pet care service providers — book services in a few taps, and providers manage listings and bookings all in one place.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind'],
    githubUrl: 'https://github.com/shanaczane/fursure',
    liveUrl: 'https://fursure-theta.vercel.app/login',
    gradient: 'linear-gradient(135deg, #101b38 0%, #24449e 55%, #4f7dfa 100%)',
  },
  {
    index: '03',
    title: 'StylePick',
    description:
      'An e-commerce mobile store system that lets customers buy and sell products right from their mobile devices.',
    tags: ['React Native', 'TypeScript', 'Expo', 'Supabase'],
    githubUrl: 'https://github.com/khaatriinaa/final-project-group13-stylepick',
    liveUrl: '',
    gradient: 'linear-gradient(135deg, #0d2430 0%, #0e5e63 55%, #22c1a8 100%)',
  },
]

export interface Course {
  name: string
  /** Link to the certificate/statement of accomplishment for this course */
  url: string
}

export interface Certification {
  provider: string
  year: string
  courses: Course[]
}

export const certifications: Certification[] = [
  {
    provider: 'DataCamp',
    year: '2026',
    courses: [
      { name: 'Introduction to Python Developers', url: 'https://www.datacamp.com/statement-of-accomplishment/course/9efdde35494f332a185b9b99b971a514d491300a?raw=1' },
      { name: 'Intermediate Python for Developers', url: 'https://www.datacamp.com/statement-of-accomplishment/course/dfd02646b707d5bb447d35a09122aee6308cc3b0?raw=1' },
      { name: 'Introduction to R', url: 'https://www.datacamp.com/statement-of-accomplishment/course/a2c17a9982a09fdb77b2ed6618117e1307ae9894?raw=1' },
      { name: 'Intermediate R', url: 'https://app.datacamp.com/learn/courses/intermediate-r' },
      { name: 'Introduction to the Tidyverse', url: 'https://www.datacamp.com/statement-of-accomplishment/course/cf9d5f82dec9fe76cf628c20b9a380d7dc82c001?raw=1' },
      { name: 'Data Manipulation with dplyr', url: 'https://www.datacamp.com/statement-of-accomplishment/course/9453102bd75f1fb6a3c356a9a497483a7a9f2f8b?raw=1' },
      { name: 'Joining Data with dplyr', url: 'https://www.datacamp.com/statement-of-accomplishment/course/66383d33af84409e9c77c213cf6edc04ecf90e56?raw=1' },
      { name: 'Introduction to Statistics in R', url: 'https://www.datacamp.com/statement-of-accomplishment/course/79ac080e028cce6fb6f3ea8c9a7cc7dde1fc1309?raw=1' },
      { name: 'Introduction to Data Visualization with ggplot2', url: 'https://www.datacamp.com/statement-of-accomplishment/course/cb9266c421c5dafe090dfdb7b8572c4f8768f168?raw=1' },
      { name: 'Intermediate Data Visualization with ggplot2', url: 'https://www.datacamp.com/statement-of-accomplishment/course/cb0055801965b0ac29d960b2401a9a5e942b45fb?raw=1' },
      { name: 'Introduction to Data Science in Python', url: 'https://www.datacamp.com/statement-of-accomplishment/course/193aca00097c69b820a502384d94278193e067e3?raw=1' },
      { name: 'Claude Code 101', url: 'https://www.datacamp.com/statement-of-accomplishment/course/d59d4fcb6401741a19589e4b4fb396aad1cf170b?raw=1' },
    ],
  },
]
