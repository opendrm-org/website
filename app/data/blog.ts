// Blog posts shown on /blog (Paper artboard "open-drm.com — Blog").
// Only posts with a written body are listed. Posts carry no publish date or read time.

export type BlogCategory = 'drm-explained'

/** Singular label used in post meta ("DRM explained"). */
export const categoryLabels: Record<BlogCategory, string> = {
  'drm-explained': 'DRM explained',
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
  /** Second mono line; switches the cover to the bottom-left "poster" layout. */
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
  author: string
  /** Short text on the index cards. */
  excerpt: string
  /** Longer standfirst on the post page. */
  lede?: string
  featured?: boolean
  cover: BlogCover
  /** "On this page" entries, each pointing at a heading in `body`. */
  toc?: { label: string; id: string }[]
  body?: BlogBlock[]
}

const INK = 'var(--color-ink)'
const SIGNAL = 'var(--color-signal)'

export const posts: BlogPost[] = [
  {
    slug: 'why-should-a-license-cost-anything-per-play',
    title: 'Why should a license cost anything per play?',
    category: 'drm-explained',
    author: 'openDRM team',
    excerpt:
      'Google charges no fee for Widevine, and FairPlay comes with a US$99-a-year Apple developer membership. So where does the per-license fee come from?',
    lede: 'Google charges no fee for Widevine credentials, and FairPlay comes with the US$99-a-year Apple Developer Program. So where does the per-license fee come from, and what are you actually paying for?',
    featured: true,
    cover: { background: SIGNAL, color: INK, font: 'display', size: 64, lineHeight: 78, text: '$0.00' },
    toc: [
      { label: 'The credentials', id: 'the-credentials' },
      { label: 'The per-play part', id: 'the-per-play-part' },
    ],
    body: [
      { type: 'heading', id: 'the-credentials', text: 'The credentials' },
      {
        type: 'paragraph',
        text: 'The DRM inside Chrome, Android and iPhone is already on the device. Google issues Widevine credentials to the company that runs the streaming service with no fee, under a license agreement. Apple includes FairPlay Streaming in the Apple Developer Program, which costs US$99 a year.',
      },
      {
        type: 'quote',
        text: 'A license server is a small piece of software that checks a token and returns a key. That shouldn\'t be billed like electricity.',
      },
      { type: 'heading', id: 'the-per-play-part', text: 'The per-play part' },
      {
        type: 'paragraph',
        text: 'Hosted vendors typically bundle the license server with hosting and support, and many meter it per license or per device. Every play becomes a line item, and the bill grows with your success.',
      },
      {
        type: 'code',
        comment: '# what openDRM checks before it returns a key',
        rows: [
          { key: 'token valid?', value: 'yes', tone: 'granted' },
          { key: 'claims match policy?', value: 'yes', tone: 'granted' },
          { key: 'streams under limit?', value: 'yes', tone: 'granted' },
          { key: 'country allowed?', value: 'yes', tone: 'granted' },
          { key: '→ return key', value: 'granted', tone: 'signal' },
        ],
      },
      {
        type: 'paragraph',
        text: 'None of those steps needs a vendor. They need your own user data and a key store you control.',
      },
      {
        type: 'paragraph',
        text: 'That is what openDRM does today, with one honest limit: it issues software keys only, ClearKey licenses for Chrome, Firefox, Edge and Android, and HLS AES-128 keys for Safari and iOS. The device receives a key it can read. Widevine and FairPlay backends are planned for phase 3, once credentials from Google and Apple arrive.',
      },
    ],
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

/** "Keep reading": pages on the site that follow on from a post. */
export function relatedFor(_post: BlogPost): RelatedLink[] {
  return [
    { eyebrow: 'Tool', title: 'Work out your own toll with the cost calculator', to: '/cost-calculator' },
    { eyebrow: 'DRM support', title: 'What openDRM supports today, and what is planned', to: '/drm-support' },
    { eyebrow: 'Security', title: 'How openDRM protects keys, and how to report a vulnerability', to: '/security' },
  ]
}
