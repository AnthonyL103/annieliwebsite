import type { SkillGroup } from './types'

export const capabilities = [
  {
    title: 'Product Discovery, Strategy & Experimentation',
    tags: ['User Pain-Point Discovery', 'Workflow Auditing', 'Feature Specs & PRDs', 'KPI & Metric Definition', 'Usability Testing', 'A/B Testing & Retention Analytics'],
    copy: 'Spot operational bottlenecks in real workflows (from Tebra chart lookups at Coastal Well Woman to content retention loops), define clear edge-case rules and success metrics, and validate ideas through structured testing.',
  },
  {
    title: 'Product & Visual Design',
    tags: ['Figma', 'Wireframing & Flows', 'Interactive Prototyping', 'Information Architecture', 'Design Systems', 'Visual Identity & Typography'],
    copy: 'Design clean multi-step flows, comparison and quick-shop layouts, and reusable templates/design systems that balance clarity, hierarchy, and user trust across product and brand surfaces.',
  },
  {
    title: 'Frontend Prototyping & Technical Execution',
    tags: ['HTML, CSS & JavaScript', 'React & TypeScript', 'Tailwind CSS', 'Python', 'AI Coding Agents & Workflows', 'AWS Amplify'],
    copy: 'Move quickly from concept to interactive prototype—building constraint-driven logic, dynamic UI states, and responsive web experiences while partnering smoothly with engineers.',
  },
  {
    title: 'Health-Tech & Domain Fluency',
    tags: ['Tebra EHR', 'Outpatient Clinic Operations', 'Patient Onboarding & Comms', 'Biological Sciences (B.S. Track)', 'Technology Management & Business Strategy'],
    copy: 'Bring frontline clinic context, clinical/care-team empathy, and quantitative/scientific discipline to health-tech workflows where accuracy, guardrails, and trust matter.',
  },
] as const

export const strengths = [
  {
    title: 'Frontline-to-Spec Translation',
    copy: 'I watch how real users work under pressure and turn repetitive manual steps into clear requirements, guardrails, and workflows.',
  },
  {
    title: 'Builder Velocity with Product Judgment',
    copy: 'I use design systems and AI-assisted coding to test ideas fast, while staying anchored to user constraints, edge cases, and measurable outcomes.',
  },
  {
    title: '0-to-1 Ownership & Cross-Team Alignment',
    copy: 'Whether co-launching Project CARE, managing clinic operations, or growing creator channels, I take ambiguous goals and drive steady execution.',
  },
  {
    title: 'Analytical Curiosity & User Empathy',
    copy: 'I pair quantitative signals (metrics, retention, usability benchmarks) with human context so products feel both smart and intuitive.',
  },
] as const

export const skills: readonly SkillGroup[] = [
  {
    group: 'Technical',
    accent: 'palm',
    items: ['HTML', 'CSS', 'JavaScript', 'Python', 'Figma Make', 'Mobile app design', 'Interactive prototyping', 'AI-assisted development', 'Debugging and prototype testing'],
  },
  {
    group: 'Product and Business',
    accent: 'sea',
    items: ['Business development', 'Business strategy', 'Product pitching', 'Workflow design', 'Feature prioritization', 'Usability test planning'],
  },
  {
    group: 'Research',
    accent: 'navy',
    items: [
      'Data analysis and interpretation',
      'Drawing evidence-based conclusions',
      'Scientific writing',
      'Hypothesis testing and experimental design',
      'AI-assisted research and synthesis',
      'Case study development',
      'Evidence-based iteration',
    ],
  },
  {
    group: 'Creative',
    accent: 'coral',
    items: [
      'Social media marketing',
      'Content strategy and planning',
      'Content creation',
      'Short-form video production and editing',
      'Graphic design',
      'Audience analysis and engagement',
      'Event promotion',
    ],
  },
  {
    group: 'Healthcare Operations',
    accent: 'gold',
    items: ['Tebra EHR', 'Patient communication', 'Scheduling', 'Specimen collection and submission', 'Lab follow-up', 'Patient intake and vitals', 'Billing'],
  },
  {
    group: 'Leadership',
    accent: 'sea',
    items: ['Team management', 'Event coordination', 'Communications coordination', 'Health education', 'Volunteer recruitment'],
  },
]
