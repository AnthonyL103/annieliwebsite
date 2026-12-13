import type { SkillGroup, Strength } from './types'

export const strengths: readonly Strength[] = [
  {
    id: 'connection',
    title: 'A vessel of communication and connection',
    text: 'My greatest strength is connecting with people. I am outgoing and approachable, and I make people comfortable sharing their perspectives. I listen closely, ask follow up questions, and help people put what they need into words. I would bring that curiosity to conversations across product, design, and engineering, building collaborative relationships through clear communication.',
    accent: 'sea',
  },
  {
    id: 'ai',
    title: 'Putting AI to good use',
    text: 'I follow how AI is changing the workforce and use it regularly in my education, from breaking down complex concepts for studying to working through coding problems and examining my reasoning. It helps me explore unfamiliar topics while practicing how to ask precise questions, evaluate answers, and analyze complex ideas.',
    accent: 'navy',
  },
  {
    id: 'software',
    title: 'Software fluency',
    text: 'Working through Python coursework and building a web prototype taught me to break problems into smaller steps, trace errors, and ask more precise questions. I bring that approach to documenting workflows, clarifying requirements, and discussing implementation options.',
    accent: 'palm',
  },
  {
    id: 'analytical',
    title: 'An analytical and creative mind',
    text: 'I look closely at how people use a platform, spot ways to improve their experience, and connect user needs with business goals. My product pitches show this in action.',
    accent: 'gold',
  },
]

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
