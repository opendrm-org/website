// Blog posts shown on /blog (Paper artboard "open-drm.com — Blog").
// Only "Why should a license cost anything per play?" has a designed body
// ("open-drm.com — Blog post"); the others render header, cover and excerpt.

export type BlogCategory = 'release' | 'guides' | 'drm-explained' | 'engineering' | 'community'

/** Filter chips on /blog. `label` is the chip text. */
export const blogCategories: { value: BlogCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'release', label: 'Releases' },
  { value: 'guides', label: 'Guides' },
  { value: 'drm-explained', label: 'DRM explained' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'community', label: 'Community' },
]

/** Singular label used in post meta ("Release · 7 min read"). */
export const categoryLabels: Record<BlogCategory, string> = {
  release: 'Release',
  guides: 'Guides',
  'drm-explained': 'DRM explained',
  engineering: 'Engineering',
  community: 'Community',
}

/** Covers are drawn (flat colour + one line of type), not images. */
export interface BlogCover {
  background: string
  color: string
  font: 'display' | 'mono'
  /** Type size and line height on the 200px card cover. */
  size: number
  lineHeight: number
  text: string
  /** Second mono line; switches the cover to the bottom-left "poster" layout (featured post). */
  sub?: string
}

export type BlogBlock =
  | { type: 'heading'; id: string; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'code'; comment: string; rows: { key: string; value: string; tone: 'granted' | 'signal' }[] }

export interface BlogPost {
  slug: string
  title: string
  category: BlogCategory
  readMinutes: number
  /** ISO date for <time datetime> and the display string from the design. */
  date: string
  dateLabel: string
  author: string
  /** Short text on the index cards. */
  excerpt: string
  /** Longer standfirst on the post page, when designed. */
  lede?: string
  featured?: boolean
  cover: BlogCover
  /** "On this page" entries; entries without `id` have no designed section yet. */
  toc?: { label: string; id?: string }[]
  body?: BlogBlock[]
}

const INK = 'var(--color-ink)'
const SIGNAL = 'var(--color-signal)'
const PANEL = 'var(--color-panel)'

export const posts: BlogPost[] = [
  {
    slug: 'opendrm-v0-3-playready-joins-widevine-and-fairplay',
    title: 'openDRM v0.3: PlayReady joins Widevine and FairPlay',
    category: 'release',
    readMinutes: 7,
    date: '2026-11-24',
    dateLabel: '24 Nov 2026',
    author: 'openDRM team',
    excerpt:
      "Edge on Windows, Xbox and most smart TVs can now get licenses from your own server. Here's what shipped and how to connect your Microsoft credentials.",
    featured: true,
    cover: {
      background: INK,
      color: SIGNAL,
      font: 'display',
      size: 120,
      lineHeight: 110,
      text: 'v0.3',
      sub: 'PlayReady · SL3000 · Xbox · Smart TVs',
    },
  },
  {
    slug: 'why-should-a-license-cost-anything-per-play',
    title: 'Why should a license cost anything per play?',
    category: 'drm-explained',
    readMinutes: 9,
    date: '2026-11-18',
    dateLabel: '18 Nov 2026',
    author: 'openDRM team',
    excerpt: "Google and Apple don't charge for DRM. So where does the per-license fee come from?",
    lede: "Google and Apple don't charge for DRM. So where does the per-license fee come from, and what are you actually paying for?",
    cover: { background: SIGNAL, color: INK, font: 'display', size: 64, lineHeight: 78, text: '$0.00' },
    toc: [
      { label: 'The free part', id: 'the-free-part' },
      { label: 'The paid part', id: 'the-paid-part' },
      // TODO: not in design — these two sections have no body copy yet.
      { label: 'What you can run yourself' },
      { label: 'When paying makes sense' },
    ],
    body: [
      { type: 'heading', id: 'the-free-part', text: 'The free part' },
      {
        type: 'paragraph',
        text: 'The DRM inside Chrome, Android and iPhone is already on the device. Google issues Widevine certificates to content owners for free, and Apple gives FairPlay credentials to members of its developer program.',
      },
      {
        type: 'quote',
        text: '"A license server is a small piece of software that checks a token and returns a key. That shouldn\'t be billed like electricity."',
      },
      { type: 'heading', id: 'the-paid-part', text: 'The paid part' },
      {
        type: 'paragraph',
        text: 'Vendors bundle hosting, support and their credentials, and meter it per license. Every play becomes a line item, and the bill grows with your success.',
      },
      {
        type: 'code',
        comment: '# what a license request actually checks',
        rows: [
          { key: 'token valid?', value: 'yes', tone: 'granted' },
          { key: 'plan includes title?', value: 'yes', tone: 'granted' },
          { key: 'device allowed?', value: 'yes', tone: 'granted' },
          { key: '→ return key', value: '2 ms', tone: 'signal' },
        ],
      },
      {
        type: 'paragraph',
        text: 'None of those steps needs a vendor. They need your user database and a key store you trust, which you already have.',
      },
    ],
  },
  {
    slug: 'hardware-vs-software-drm-without-the-jargon',
    title: 'Hardware vs software DRM, without the jargon',
    category: 'drm-explained',
    readMinutes: 12,
    date: '2026-11-11',
    dateLabel: '11 Nov 2026',
    author: 'openDRM team',
    excerpt: 'What a security level actually protects, and when to require one.',
    cover: { background: PANEL, color: INK, font: 'mono', size: 22, lineHeight: 28, text: 'L1 · L3 · SL3000' },
  },
  {
    slug: 'getting-your-widevine-and-fairplay-credentials-a-field-guide',
    title: 'Getting your Widevine and FairPlay credentials: a field guide',
    category: 'guides',
    readMinutes: 15,
    date: '2026-11-04',
    dateLabel: '4 Nov 2026',
    author: 'openDRM team',
    excerpt: 'Which forms, which account, and what to write in each box.',
    cover: { background: INK, color: SIGNAL, font: 'mono', size: 20, lineHeight: 24, text: 'cert.der ✔' },
  },
  {
    slug: 're-packaging-3-tb-of-hls-without-re-encoding',
    title: 'Re-packaging 3 TB of HLS without re-encoding',
    category: 'engineering',
    readMinutes: 11,
    date: '2026-10-28',
    dateLabel: '28 Oct 2026',
    author: 'openDRM team',
    excerpt: 'From TS segments to CMAF cbcs, one course at a time.',
    cover: { background: PANEL, color: INK, font: 'display', size: 64, lineHeight: 78, text: '3 TB' },
  },
  {
    slug: 'stream-limits-that-dont-annoy-paying-viewers',
    title: "Stream limits that don't annoy paying viewers",
    category: 'guides',
    readMinutes: 8,
    date: '2026-10-21',
    dateLabel: '21 Oct 2026',
    author: 'openDRM team',
    excerpt: 'Lease lengths, grace periods and the error message that works.',
    cover: { background: SIGNAL, color: INK, font: 'mono', size: 22, lineHeight: 28, text: 'denied: concurrency' },
  },
  {
    slug: 'why-were-building-opendrm-in-the-open',
    title: "Why we're building openDRM in the open",
    category: 'community',
    readMinutes: 4,
    date: '2026-10-14',
    dateLabel: '14 Oct 2026',
    author: 'openDRM team',
    excerpt: 'DRM is infrastructure. Infrastructure should be yours.',
    cover: { background: INK, color: '#FFFFFF', font: 'display', size: 56, lineHeight: 68, text: 'Hello, world' },
  },
]

export function findPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug)
}

export interface RelatedLink {
  eyebrow: string
  title: string
  to: string
}

/** "Keep reading": one post (same category first), then the calculator and the case study. */
export function relatedFor(post: BlogPost): RelatedLink[] {
  const others = posts.filter((p) => p.slug !== post.slug)
  const next = others.find((p) => p.category === post.category) ?? others[0]!
  return [
    { eyebrow: categoryLabels[next.category], title: next.title, to: `/blog/${next.slug}` },
    { eyebrow: 'Tool', title: 'Work out your own toll with the cost calculator', to: '/cost-calculator' },
    { eyebrow: 'Case study', title: 'Happy Thoughts is moving 3 TB off public URLs', to: '/customers/happy-thoughts' },
  ]
}
