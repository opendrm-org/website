// Customer stories (Paper artboards "open-drm.com — Case studies" and
// "open-drm.com — Case study: Happy Thoughts").

export type Industry = 'e-learning' | 'ott' | 'wellness' | 'enterprise'

/** Filter chips on /customers. */
export const industryFilters: { value: Industry | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'e-learning', label: 'E-learning' },
  { value: 'ott', label: 'OTT' },
  { value: 'wellness', label: 'Wellness' },
  { value: 'enterprise', label: 'Enterprise' },
]

export const industryLabels: Record<Industry, string> = {
  'e-learning': 'E-learning',
  ott: 'OTT',
  wellness: 'Wellness',
  enterprise: 'Enterprise',
}

export interface Stat {
  value: string
  label: string
  signal?: boolean
}

export interface Customer {
  slug: string
  name: string
  industry: Industry
  country: string
  /** Card text in "All stories". */
  summary: string
  /** Story page; customers without a designed page link back to /customers. */
  to: string
  featured?: {
    lead: string
    stats: Stat[]
  }
}

export const customers: Customer[] = [
  {
    slug: 'happy-thoughts',
    name: 'Happy Thoughts',
    industry: 'e-learning',
    country: 'India',
    summary: 'Protecting a 1,284-course library on Bunny CDN with their own license server.',
    to: '/customers/happy-thoughts',
    featured: {
      lead: '1,284 meditation courses and 3 TB of video, moving from open CDN links to Widevine and FairPlay across web, Android and iPhone.',
      stats: [
        { value: '3 TB', label: 'of HLS video' },
        { value: '3 platforms', label: 'web, Android, iPhone' },
        { value: '₹0', label: 'per license', signal: true },
      ],
    },
  },
]

/** Dashed "Your story here" cards; shown under every filter. */
export const storyPrompts: { body: string }[] = [
  { body: "Running openDRM in production? We'd love to write it up with you." },
  { body: 'Migrating from a hosted vendor? Tell us how it went.' },
]

/**
 * Where "Share your story" and "Submit a case study" go.
 * TODO: not in design — no submission form or contact address exists; /pricing is where "Talk to us" goes.
 */
export const STORY_SUBMIT_TO = '/pricing'

/** Body of /customers/happy-thoughts. */
export const happyThoughtsStory = {
  title: 'How Happy Thoughts is moving 3 TB of courses off public URLs.',
  tags: ['E-learning', 'India', 'Widevine · FairPlay'],
  stats: [
    { value: '1,284', label: 'courses' },
    { value: '3 TB', label: 'HLS on Bunny Storage' },
    { value: '3', label: 'platforms: web, Android, iPhone' },
    { value: '₹0', label: 'per license, per device', signal: true },
  ] as Stat[],
  facts: [
    { label: 'Company', value: 'Happy Thoughts, by WOW Publishings' },
    { label: 'Stack', value: 'Django, Expo + expo-video, MediaConvert, Bunny Storage and CDN' },
    { label: 'DRM', value: 'Widevine, FairPlay, HLS-AES fallback' },
    { label: 'Status', value: 'Rolling out', strong: true },
  ] as { label: string; value: string; strong?: boolean }[],
  problem:
    "Every course lived on a public CDN link. Anyone who opened the network tab could save a full course and pass it around. Hosted DRM is usually metered per license, which doesn't fit a subscription priced for an Indian audience.",
  plan: [
    { step: 'Phase 1', text: 'Deploy openDRM next to the Django backend. HLS-AES keys with signed playback tokens.' },
    { step: 'Phase 2', text: "Turn on Bunny token authentication so segments can't be fetched without a signed URL." },
    {
      step: 'Credentials',
      text: 'Widevine requested under their own company account. FairPlay pending with the account holder.',
    },
    {
      step: 'Phase 3',
      text: 'Re-package the library to CMAF cbcs and switch titles to hardware DRM, course by course.',
    },
  ],
  // The design labels this quote as a placeholder pending approval.
  quote: '"We wanted the protection big streaming apps have, without a bill that grows every time a student presses play."',
  quoteNote: 'Placeholder quote, to be approved by Happy Thoughts',
}
