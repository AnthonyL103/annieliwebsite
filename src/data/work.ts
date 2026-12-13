import type { WorkRole } from './types'

export const workIntro = {
  org: 'Coastal Well Woman',
  place: 'Goleta, CA · August 2025–October 2026',
  text: 'A women’s health practice owned by Laura Abrignani, NP, where I managed front-office operations and helped grow the practice.',
} as const

export const roles: readonly WorkRole[] = [
  {
    id: 'office',
    eyebrow: 'Office Manager and Medical Assistant',
    title: 'Keeping the practice running',
    summary:
      'I coordinated scheduling, referrals, patient communications, lab orders, and billing, and supported clinical visits from intake to room preparation.',
    bullets: [
      'Coordinate appointments, laboratory result workflows, and daily administrative operations.',
      'Take vitals, prepare exam rooms, and collect and submit specimens for testing. Follow up on lab results.',
      'Make sure new and returning patients can reach the practice through its secure patient portal.',
    ],
    accent: 'sea',
  },
  {
    id: 'assistant',
    eyebrow: 'Personal Assistant to the practice owner',
    title: 'Growing the business side',
    summary:
      'I also helped plan events, designed graphics, and refined how the practice reached new patients.',
    bullets: [
      'Manage clinic social media, create patient and event materials, and help plan events.',
      'Improve the practice website and look for ways to simplify office workflows.',
      'Research new medications, meet with pharmaceutical representatives, and help evaluate the samples they provide.',
      'Develop business operations, outreach strategy, and administrative procedures, from bringing in new patients to organizing their information.',
    ],
    accent: 'navy',
  },
]
