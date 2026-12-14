import { photos } from './photos'
import type { Pitch } from './types'

export const pitches: readonly Pitch[] = [
  {
    id: 'tebra',
    title: 'Tebra Bulk Portal Invitations',
    metadata: [
      { label: 'Role', text: 'Clinic operations · Product & UX proposal' },
      { label: 'Domain', text: 'Health-tech · EHR workflows' },
      { label: 'Status', text: 'Independent proposal · Validation planned' },
      { label: 'Key Artifacts', text: 'Workflow spec · UI mockups · Test plan' },
    ],
    overview: 'At Coastal Well Woman, I used Tebra to coordinate patient communication. To send a portal invitation, staff had to open each patient chart, go to Demographics → Patient Portal, and check the status before sending. A patient record marked “active” could still have an unactivated portal. Without a batch filter or review step, follow-up was slow, and patients without portal access often called the clinic for routine questions.',
    figures: [
      {
        label: 'Before · Individual chart',
        src: photos.tebraPortal,
        alt: 'Tebra patient chart showing the manual portal invitation step',
        caption: 'Check portal activation and send an invitation one chart at a time.',
      },
      {
        label: 'After · Filter and select',
        src: photos.pitchFilter,
        alt: 'Proposed Tebra patient list filtered to patients who have not activated their portals',
        caption: 'Filter by portal activation, select eligible patients, and see why other records are skipped.',
      },
      {
        label: 'After · Review before send',
        src: photos.pitchReview,
        alt: 'Proposed review screen summarizing first invitations, reminders, and skipped records',
        caption: 'Confirm the exact counts for first invitations, reminders, and skipped records before sending.',
      },
    ],
    specs: [
      ['Activation status', 'Filter by Not activated, Activated, or All. Within Not activated, distinguish Never invited from Invited, not activated.'],
      ['Recipient action', 'Queue a first invitation or a reminder based on invitation history. Exclude activated accounts from the send batch.'],
      ['Eligibility', 'Show selected and skipped counts with reasons. Block sends for missing email, communication opt-outs, and inactive or discharged records.'],
      ['Confirmation', 'Require one review step before sending. The extra step makes recipient counts, action types, and exclusions visible before staff commit.'],
    ],
    validation: 'I’d ask front-desk staff to complete the same six-patient scenario in the legacy workflow and the proposed flow. The test roster would include a new patient, a returning patient who needs a reminder, an activated account, a patient who opted out, and a patient without an email.',
    metrics: [
      ['Task time', 'Compare completion time and chart or screen clicks against the per-chart workflow.'],
      ['Send accuracy', 'Check intended recipients, first-invite versus reminder comprehension, and whether ineligible records are skipped.'],
      ['Portal adoption', 'If shipped, track activation after outreach and routine phone inquiries handled by the front desk.'],
    ],
    disclaimer: 'Independent proposal based on clinic operations experience.',
  },
  {
    id: 'creator-picks',
    title: 'CreatorPicks',
    metadata: [
      { label: 'Role', text: 'Product management · Product design · Frontend' },
      { label: 'Domain', text: 'Creator commerce · Product discovery' },
      { label: 'Status', text: 'Standalone concept · Pilot planned' },
      { label: 'Key Artifacts', text: 'Product spec · UI mockups · Pilot plan' },
    ],
    overview: 'Followers kept asking me about the gear I used for training. Recommendations can get buried in videos, and a link-in-bio list rarely explains why a product works for a specific workout. CreatorPicks gives creators one shareable profile for firsthand comparisons and quick-access favorites, with clear attribution for affiliate links, gifted products, and sponsorships.',
    figures: [
      {
        label: '01 · Profile and My Reviews',
        src: photos.creatorReviews,
        alt: 'Creator profile and My Reviews hub with comparison cards',
        caption: 'Keep the creator bio and niche visible while visitors switch between Reviews and Favorites.',
      },
      {
        label: '02 · My Product Favorites',
        src: photos.creatorFavorites,
        alt: 'Creator’s Product Favorites shelf showing recommended items',
        caption: 'Make a saved pick fast to find with a short rationale, disclosure, and retailer link.',
      },
      {
        label: '03 · Firsthand comparison',
        src: photos.creatorComparison,
        alt: 'Creator comparison of Bose QuietComfort and AirPods Max for lifting',
        caption: 'Compare gear by use case, fit, and comfort, with a clear recommendation and retailer attribution.',
      },
    ],
    specs: [
      ['Profile & tabs', 'Keep creator context visible across My Reviews and My Product Favorites. Store the active tab in the URL for sharing and use accessible tab and panel semantics.'],
      ['Reviews & favorites', 'Use reusable product records across both views. Store comparison verdicts and use-case notes in structured content so creators can reuse the same item.'],
      ['Disclosures & events', 'Require disclosure metadata and surface it on review cards and retailer links. Track outbound click events separately from review engagement.'],
      ['Monetization', 'Start with creator affiliate commissions on qualifying purchases. Explore platform revenue sharing during a pilot while keeping paid relationships visible.'],
    ],
    validation: 'I’d pilot publishing with a small group of creators, then ask followers to find a product, explain why it was recommended, and identify any paid or gifted relationship before opening a retailer link.',
    metrics: [
      ['Creator publishing', 'Measure time to publish, where creators get stuck, and disclosure completion.'],
      ['Discovery & trust', 'Measure task completion and whether followers understand the rationale and can accurately identify disclosures.'],
      ['Retailer click-through', 'Track outbound CTR by Reviews and Favorites to see which view helps visitors reach a retailer.'],
    ],
    disclaimer: 'Standalone concept adapted from my earlier Wirecutter Creator Picks proposal. Some mockups retain the original branding.',
  },
]
