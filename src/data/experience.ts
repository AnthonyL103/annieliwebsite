import cottageLogo from '../assets/photos/cottage-health-logo.png'
import kinLogo from '../assets/photos/kin-logo.png'
import { photos } from './photos'

type ExperienceRole = {
  id: string
  organization: string
  title: string
  dates: string
  tags: readonly string[]
  description: string
  logo?: string
  fullWidth?: boolean
}

export const experienceSections: readonly { id: string; title: string; roles: readonly ExperienceRole[] }[] = [
  {
    id: 'clinical-operations',
    title: 'Clinical & Business Operations',
    roles: [
      {
        id: 'coastal-well-woman',
        organization: 'Coastal Well Woman',
        title: 'Medical Office Operations & Systems Assistant',
        dates: 'Goleta, CA · Aug 2025 – Oct 2026',
        tags: ['Tebra EHR Systems', 'Workflow Auditing', 'Clinical Operations', 'Patient Onboarding & Comms'],
        description: 'Working on the front lines of a fast-moving outpatient women’s health clinic gave me direct visibility into how clinical software behaves under real operational pressure. Across scheduling, referrals, billing support, and patient messaging in Tebra EHR, I audited daily administrative friction and translated frontline bottlenecks into structured UI/UX and workflow improvement proposals. Alongside coordinating clinic operations, lab-result follow-ups, and pharmaceutical sample and medication evaluations, I designed patient-facing educational materials and digital communications to streamline patient onboarding.',
        logo: photos.cwwLogo,
        fullWidth: true,
      },
      {
        id: 'healing-with-horses',
        organization: 'Healing with Horses Retreat',
        title: 'Retreat Operations & Support Intern',
        dates: 'Malibu, CA · Apr – May 2026',
        tags: ['Health & Wellness Operations', 'Event Logistics', 'Stakeholder Empathy', 'Environment Readiness'],
        description: 'Supported a licensed psychotherapist in executing a three-day grief and trauma therapy retreat featuring equine-assisted activities. Managed session material preparation, physical space setup, and calm, reliable on-site coordination in a high-trust therapeutic environment.',
      },
      {
        id: 'independent-childcare',
        organization: 'Independent Childcare',
        title: 'Self-Employed Care & Operations',
        dates: '2020 – Present',
        tags: ['0-to-1 Client Acquisition', 'Relationship Management', 'Schedule & Routine Execution', 'High-Trust Ownership'],
        description: 'Built and operated an independent, multi-year childcare service—handling direct family outreach, parent interviews, booking logistics, and daily care routines. Developed strong communication, adaptability, and end-to-end accountability in environments where families rely on consistent execution.',
      },
    ],
  },
  {
    id: 'leadership',
    title: 'Leadership, Growth & Creative Direction',
    roles: [
      {
        id: 'project-care',
        organization: 'Project CARE Club for Women’s Health, UCSB',
        title: 'Founding Board Member & Creative Director',
        dates: 'Santa Barbara, CA · 2025 – Present',
        tags: ['0-to-1 Org Building', 'Design Systems & Brand Identity', 'Figma & Canva', 'Cross-Team Leadership'],
        description: 'Co-launched a campus women’s health organization from zero to one by managing volunteer workflows, coordinating cross-team execution, and organizing community outreach events. I built the club’s visual identity, typography system, and reusable Figma and Canva templates across **40+ graphics and short-form videos**, growing its digital presence to **500 followers within two months**.',
        logo: photos.careLogo,
      },
      {
        id: 'content-creation',
        organization: 'Independent Content Creator',
        title: 'Creative Production, Growth & Audience Analytics',
        dates: '2026 – Present',
        tags: ['Retention Analytics', 'Iterative A/B Testing', 'Art Direction & Video', 'Brand Partnerships'],
        description: 'Scaled multi-platform fitness, nutrition, and lifestyle channels to **14,700+ combined followers**, with top videos reaching **200,000+ views**, and secured paid brand partnerships. I used audience retention metrics to run iterative A/B tests on visual framing, pacing, and narrative hooks, turning recurring community questions into real product concepts.',
      },
    ],
  },
  {
    id: 'community-service',
    title: 'Healthcare & Community Service',
    roles: [
      {
        id: 'cottage-hospital',
        organization: 'Santa Barbara Cottage Hospital',
        title: 'Emergency Department Volunteer',
        dates: 'Santa Barbara, CA · 2024 – 2026',
        tags: ['High-Acuity Healthcare Environment', 'Patient Wayfinding', 'Clinical Team Support'],
        description: 'Supported clinical staff in a high-volume emergency department by assisting patients and visitors with wayfinding, maintaining stocked clinical spaces, and observing real-time care coordination under pressure. I also completed EMT certification coursework and earned CPR certification.',
        logo: cottageLogo,
      },
      {
        id: 'kids-in-nutrition',
        organization: 'Kids In Nutrition',
        title: 'Volunteer Elementary School Instructor',
        dates: 'Santa Barbara, CA · 2025 – 2026',
        tags: ['Curriculum Design', 'Health Education', 'Public Speaking'],
        description: 'Developed and taught weekly interactive nutrition lessons for Santa Barbara public elementary school students, translating foundational nutrition science into engaging, accessible activities.',
        logo: kinLogo,
      },
    ],
  },
]
