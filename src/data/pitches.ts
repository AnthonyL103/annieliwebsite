import { photos } from './photos'
import type { Pitch } from './types'

export const pitches: readonly Pitch[] = [
  {
    id: 'tebra',
    title: 'Bulk Patient Portal Invitations — Tebra EHR',
    tags: ['HEALTH-TECH', 'EHR WORKFLOWS', 'PM + PD'],
    summary: 'A clinic workflow proposal for Tebra that replaces manual, chart-by-chart patient portal invitations with activation-status filtering, eligibility guardrails, and batch review before sending.',
    overview: 'In outpatient clinic operations—where providers rely on secure portal messaging for prescriptions, symptoms, and lab results—staff need patients to activate their Tebra portals. Currently, staff have to open each individual patient chart, go to *Demographics > Patient Portal*, check activation status, and send invites one by one.',
    problems: [
      { label: 'Misleading "Active" Status', text: 'In Tebra, an "active patient" record means an account exists in the system, not that the patient has activated or logged into their portal.' },
      { label: 'Manual Bottlenecks & Phone Backlog', text: "Chart-by-chart checks don't scale across full rosters or part-time schedules, leaving unactivated patients to call the phone line instead of messaging through the portal." },
      { label: 'No Batch Filter or Pre-Send Check', text: "Staff can't filter patients by portal activation status in bulk or verify who is eligible before sending." },
    ],
    walkthroughTitle: 'How the Proposed Workflow Works',
    figures: [
      {
        label: 'Legacy Chart-by-Chart Flow',
        src: photos.tebraPortal,
        alt: 'Legacy Tebra Demographics and Patient Portal screen',
        caption: 'Staff open a single patient record and navigate to *Demographics > Patient Portal* to check status and send a single invitation.',
      },
      {
        label: 'Activation Status Filter & Batch Selection',
        src: photos.pitchFilter,
        alt: 'Proposed Bulk Portal Invitations table and activation status filter',
        caption: 'Staff open *Portal invitations*, filter by **Activation Status** (*Not activated*, *Activated*, or *All patients*), and distinguish *First invitation* (*Never invited*) from *Reminder* (*Invited, not activated*). Batch controls show live **selected** vs. **skipped** counts (such as *missing email* or *opted out*).',
      },
      {
        label: 'Pre-Send Review Confirmation',
        src: photos.pitchReview,
        alt: 'Review invitations confirmation modal showing first invitations, reminders and skips',
        caption: "Before dispatching emails, staff review a summary showing exact counts of **First invitations**, **Reminders**, and **Skipped** patients so returning patients shifting from phone calls to portal messaging receive the right message and ineligible records aren't contacted by mistake.",
      },
    ],
    specsTitle: 'Functional & Workflow Specifications',
    specs: [
      { id: 'FLT-01', label: 'Activation Status Query & Filter', text: 'Query patient roster by portal activation state (`not_activated`, `activated`, `all`) and sub-state (`never_invited` vs. `invited_not_activated`) to map each row to `first_invitation` or `reminder`.' },
      { id: 'GRD-02', label: 'Eligibility & Skip Guardrails', text: 'Evaluate contact and consent fields (`email` presence, `portal_opt_out` flag, active/eligible record state) before allowing selection. Automatically mark ineligible rows as skipped with a clear reason (`missing email`, `opted out`) and prevent accidental batch inclusion.' },
      { id: 'SEL-03', label: 'Batch Selection State', text: 'Support `Select all eligible` and row-level toggles while dynamically computing `selected_count` and `skipped_count` for the active filtered view.' },
      { id: 'REV-04', label: 'Pre-Send Review Payload', text: 'Generate a confirmation summary grouping recipients by action type (`first_invitation` count + list, `reminder` count + list, `skipped` count + reason) prior to triggering the batch email send action.' },
    ],
    impact: [
      { label: 'Why This Matters', text: 'Patient-authored portal messages rose **153%** between 2020 and 2025 (from 0.99 to 2.50 messages per active patient per year), with higher messaging prevalence among female patients (33.0% vs. 26.1% among male patients). Yet active portal engagement across outpatient populations often hovers around **20%–30%**, leaving a major onboarding gap.' },
      { label: 'Operational Impact at Coastal Well Woman', text: "At Coastal Well Woman, where providers rely on Tebra's portal for prescriptions, symptoms, and lab results, checking portal activation chart by chart didn't scale across full patient rosters or part-time shifts. Replacing manual lookups with activation-status filtering, automatic skip guardrails, and a pre-send review modal turns a repetitive, error-prone administrative task into a single, reliable batch workflow." },
    ],
    testing: {
      intro: 'To validate usability before engineering rollout, I would run a timed benchmark test with front-desk clinic staff using a controlled **6-patient test scenario** designed to cover every edge case in the workflow:',
      cases: [
        { label: 'Unactivated New Patient', text: 'Should be selected and labeled *First invitation*.' },
        { label: 'Unactivated Returning Patient', text: 'Previously invited, still unactivated; should be selected and labeled *Reminder* so returning patients accustomed to phone calls understand exclusive portal messaging expectations.' },
        { label: 'Already-Activated Patient', text: 'Filtered out of the *Not activated* view.' },
        { label: 'Opted-Out Patient', text: 'Automatically unchecked and flagged *Skip — opted out*.' },
        { label: 'Missing Email Patient', text: 'Automatically unchecked and flagged *Skip — missing email*.' },
        { label: 'Active EHR Record Verification', text: 'Distinguishes a patient who simply has a practice account from one who has actually logged in and activated their portal.' },
      ],
    },
    metricsTitle: 'Protocol & Success Metrics',
    metrics: [
      { label: 'Time & Navigation Efficiency', text: 'Measure total task completion time and number of patient charts/screens opened per batch compared to the legacy per-chart flow (*Demographics > Patient Portal*).' },
      { label: 'Batch & Label Accuracy', text: 'Verify 100% precision in matching eligible patients to *First invitation* vs. *Reminder* and **0 unintended sends** to missing-email or opted-out records.' },
      { label: 'Pre-Send Comprehension Check', text: 'Before staff click *Send* on the review modal, ask who they expect will receive each message type to confirm label clarity.' },
      { label: 'Downstream Clinic KPIs', text: 'Track post-launch portal activation rates across new and returning cohorts alongside reductions in routine front-desk phone inquiries.' },
    ],
  },
  {
    id: 'creator-picks',
    title: 'CreatorPicks',
    tags: ['INDEPENDENT CONCEPT', 'CONSUMER & CREATOR TOOLS', 'PM + PD + FRONTEND'],
    summary: 'An independent product concept for a shareable creator storefront and comparison hub that pairs structured firsthand gear reviews with a quick-access product favorites shelf.',
    overview: 'Creators frequently get asked about the gear they use, but recommendations shared in short-form videos or stories get buried quickly in social feeds. Standard link-in-bio tools list raw URLs without explaining *why* a creator picks one item over another for a specific workout or use case, while unclear sponsorship or affiliate framing can make recommendations harder to trust.',
    walkthroughTitle: 'How the Product Experience Works',
    figures: [
      {
        label: 'Creator Profile & Dual-Tab Navigation',
        src: photos.creatorReviews,
        alt: 'Creator profile and My Reviews hub with comparison cards',
        caption: "Visitors land on a creator's profile with niche context and switch cleanly between **My Reviews** (structured gear comparisons) and **My Product Favorites** (fast shopping access).",
      },
      {
        label: 'My Product Favorites (Quick-Shop Shelf)',
        src: photos.creatorFavorites,
        alt: 'My Product Favorites grid with recommended products and shopping links',
        caption: 'Followers who already know what they want can scan curated cards with product imagery, concise fit/use notes, disclosure context, and direct retailer links.',
      },
      {
        label: 'My Reviews (Firsthand Comparison View)',
        src: photos.creatorComparison,
        alt: 'Firsthand comparison of Bose QuietComfort and AirPods Max for lifting',
        caption: 'Followers comparing options—such as *Bose QuietComfort vs. AirPods Max for lifting*—can read structured trade-offs around weight, ear cushion comfort/sweat, and workout suitability before clicking through to a retailer.',
      },
    ],
    specsTitle: 'Functional & Technical Specifications',
    specs: [
      { id: 'PRF-01', label: 'Profile & Tab State Management', text: 'Manage active view state (`reviews` vs. `favorites`) and sync with URL state/parameters while preserving creator header metadata and accessible `tablist` / `tabpanel` semantics.' },
      { id: 'CMP-02', label: 'Structured Comparison Model', text: 'Model comparison entries with compared item references, primary pick/verdict callout, use-case/trade-off points, and outbound links so comparison views render consistently across categories.' },
      { id: 'SHF-03', label: 'Favorites Catalog & Link Schema', text: 'Represent curated items with product title, visual asset, short rationale copy, retailer URL, and category/niche metadata for fast grid rendering.' },
      { id: 'TRK-04', label: 'Disclosure Guardrails & Click Telemetry', text: 'Require explicit attribution/disclosure flags (e.g., firsthand pick, affiliate link, gifted/sponsored) on profiles, comparisons, and outbound links, paired with click events to measure outbound retailer engagement.' },
    ],
    metricsTitle: 'Monetization, Guardrails & Pilot Metrics',
    metrics: [
      { label: 'Monetization & Trust Model', text: 'Supports affiliate commissions on qualifying retailer purchases (with potential platform revenue-share evaluated in a pilot) alongside strict, visible disclosures separating firsthand picks from paid placements.' },
      { label: 'Creator & Follower Validation', text: 'Run a creator pilot to measure authoring completion, disclosure accuracy, and publishing friction; test with followers on task completion (finding a pick), comprehension of why it was chosen, disclosure clarity, and outbound click-through rate (CTR).' },
    ],
  },
]
