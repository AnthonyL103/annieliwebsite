import cottageLogo from '../assets/photos/cottage-health-logo.png'
import kinLogo from '../assets/photos/kin-logo.png'
import { links } from './profile'
import { photos } from './photos'
import type { ServiceItem } from './types'

export const service: readonly ServiceItem[] = [
  {
    id: 'care-board',
    tag: 'Founding board',
    title: 'Board Member',
    org: 'Project CARE for Women’s Health, UCSB',
    text: 'As part of the original board, I helped launch the UC Santa Barbara chapter. We planned donation drives, hygiene drives, and charity runs supporting women’s health education and global access to essential supplies. We built volunteer teams and spread the word until more than 50 volunteers showed up to our first interest meeting.',
    image: photos.careLogo,
    imageAlt: 'Project CARE for Women’s Health logo',
    imageFit: 'contain',
    link: links.careSite,
    accent: 'coral',
  },
  {
    id: 'care-social',
    tag: 'Content and communications',
    title: 'Social Media Director',
    org: 'Project CARE for Women’s Health, UCSB',
    meta: '500 Instagram followers in the first two months',
    text: 'I plan, create, and publish content for Project CARE, from our Women’s Health Wednesday graphics to event posts and Reels. I’m usually either in front of the camera or editing.',
    image: photos.carePosts,
    imageAlt: 'A grid of Project CARE Instagram graphics in pink and purple',
    link: links.careInstagram,
    accent: 'navy',
  },
  {
    id: 'kin',
    logo: kinLogo,
    tag: 'Teaching',
    title: 'Elementary School Instructor',
    org: 'Kids In Nutrition UCSB',
    meta: '50 hours',
    text: 'I developed course content and teach hands-on nutrition lessons for Santa Barbara public school students. Our classes run once a week for six weeks in elementary and middle schools, covering healthy eating, cutting food waste, and turning leftovers into delicious recipes.',
    link: links.kin,
    accent: 'palm',
  },
  {
    id: 'ed',
    logo: cottageLogo,
    tag: 'Healthcare',
    title: 'Emergency Department Volunteer',
    org: 'Santa Barbara Cottage Hospital',
    meta: '60 hours',
    text: 'I assisted patients and visitors, helped them find their way around the emergency department, and supported the clinical team by keeping spaces stocked and organized.',
    accent: 'sea',
  },
]
