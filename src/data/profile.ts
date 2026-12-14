import type { LinkRef } from './types'

export const profile = {
  name: 'Annie Li',
  first: 'Annie',
  location: 'Santa Barbara, CA',
  school: 'UC Santa Barbara',
  degree: 'B.S. Biological Sciences',
  status: 'In progress',
  email: 'annie_li02@icloud.com',
  schoolEmail: 'annieli@ucsb.edu',
  phone: '425-647-0183',
  tagline: 'Student. Operator. Creator. Connector.',
  blurb:
    'A Biological Sciences student at UC Santa Barbara with real healthcare operations experience, a creator’s eye, and a habit of turning everyday frustrations into practical product ideas.',
} as const

export const links = {
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/annieli0183' },
  resume: {
    label: 'Resume',
    href: 'https://docs.google.com/document/d/1DlvGYSB4KGO0ugDXWxNuGIeI2b5fWLSBtwvTcgAl5Dw/edit?usp=sharing',
  },
  personalLetter: {
    label: 'Personal Letter',
    href: 'https://docs.google.com/document/d/1J-RYNSp-6G89nHWtOElZjbNdRNt8lTK2RfZxvxakIv4/edit?usp=sharing',
  },
  coastalWellWoman: { label: 'Coastal Well Woman website', href: 'https://coastalwellwoman.com/' },
  careSite: { label: 'Project CARE website', href: 'https://www.thecareinitiative.org/' },
  careInstagram: { label: 'Project CARE Instagram', href: 'https://www.instagram.com/projectcare_ucsb/' },
  fitnessTikTok: { label: '@annieliifts on TikTok', href: 'https://www.tiktok.com/@annieliifts' },
  foodInstagram: { label: 'My food Instagram', href: 'https://www.instagram.com/biggie.li1/' },
  kin: { label: 'Kids In Nutrition UCSB', href: 'https://www.kidsinnutrition.org/ucsb' },
  artPortfolio: {
    label: 'My art portfolio',
    href: 'https://drive.google.com/drive/folders/18-hnOGmmJ5fN5v1XM4ock0PHm5Ef-bzs?usp=drive_link',
  },
} as const satisfies Record<string, LinkRef>

export const nav = [
  { id: 'top', label: 'Home' },
  { id: 'projects', label: 'Technical Projects' },
  { id: 'work', label: 'Professional Experience' },
  { id: 'strengths', label: 'Skills & Strengths' },
  { id: 'service', label: 'Community Contributions' },
  { id: 'life', label: 'Outside of Work' },
  { id: 'contact', label: 'Contact' },
] as const

export const fitnessFirstWeek = [
  { value: '650', label: 'Followers' },
  { value: '6,000', label: 'Likes' },
  { value: '65,000', label: 'Views' },
] as const

type IntroHighlight = {
  readonly title: string
  readonly detail: string
  readonly metrics?: readonly { readonly value: string; readonly label: string }[]
}

export const stats: readonly IntroHighlight[] = [
  {
    title: 'Product & Technical Projects',
    detail: 'Designed a bulk-invite workflow for Tebra and built EatClean, a meal-planning prototype.',
  },
  {
    title: 'Clinic Management & Operations',
    detail: 'Coordinated scheduling, referrals, patient communication in Tebra, and lab follow-up at Coastal Well Woman.',
  },
  {
    title: 'Founding Board Member & Creative Director',
    detail: 'Helped launch UCSB’s Project CARE chapter, created 40+ graphics and videos, and grew its Instagram to 500 followers in two months.',
  },
  {
    title: 'Independent Content Creator',
    detail: 'Reached 700 followers and 70,000 views in my first 10 days on @annieliifts by using audience analytics to refine my fitness and nutrition videos.',
  },
]

/** Coursework and core skills, hung up as bunting. */
export const bunting: readonly string[] = [
  'Business Strategy',
  'Intermediate Python',
  'Quantitative Analysis',
  'Scientific Research',
  'Experimental Projects',
  'Communication',
  'Event Coordination',
  'Graphic Design',
]
