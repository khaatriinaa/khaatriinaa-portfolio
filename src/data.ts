/* ------------------------------------------------------------------
   Edit everything in this file to make the template yours.
------------------------------------------------------------------- */

export const site = {
  brand: 'KhatDev',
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
    { label: 'Twitter', href: 'https://twitter.com/', icon: 'twitter' },
    { label: 'Instagram', href: 'https://instagram.com/', icon: 'instagram' },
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
  { value: '3+', label: 'Projects Built', icon: 'code' },
  { value: '10+', label: 'DataCamp Courses', icon: 'shield' },
  { value: '2', label: 'Seminars Attended', icon: 'calendar' },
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
    tags: ['Next.js', 'TypeScript', 'Supabase', 'OpenAI'],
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

export interface Certification {
  provider: string
  year: string
  courses: string[]
}

export const certifications: Certification[] = [
  {
    provider: 'DataCamp',
    year: '2026',
    courses: [
      'Introduction to Python Developers',
      'Intermediate Python for Developers',
      'Introduction to R',
      'Intermediate R',
      'Introduction to the Tidyverse',
      'Data Manipulation with dplyr',
      'Joining Data with dplyr',
      'Introduction to Statistics in R',
      'Introduction to Data Visualization with ggplot2',
      'Intermediate Data Visualization with ggplot2',
    ],
  },
]
