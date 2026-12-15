// External destinations used across the site.
export const GITHUB_ORG = 'https://github.com/opendrm-org'
export const GITHUB_REPO = 'https://github.com/opendrm-org/opendrm'
export const DOCS_URL = 'https://docs.open-drm.com'
export const DOCKER_IMAGE = 'ghcr.io/opendrm-org/opendrm'

export interface NavItem {
  label: string
  to: string
}

export const mainNav: NavItem[] = [
  { label: 'Product', to: '/product' },
  { label: 'DRM support', to: '/drm-support' },
  { label: 'Self-host', to: '/self-hosting' },
  { label: 'Cost calculator', to: '/cost-calculator' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Docs', to: DOCS_URL },
  { label: 'Blog', to: '/blog' },
  { label: 'Customers', to: '/customers' },
]

export const proNav: NavItem[] = [
  { label: 'Pipeline', to: '/pro#pipeline' },
  { label: 'Modules', to: '/pro#modules' },
  { label: 'openDRM core', to: '/' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Docs', to: DOCS_URL },
  { label: 'Customers', to: '/customers' },
]

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/product' },
      { label: 'How it works', to: '/#how-it-works' },
      { label: 'DRM support', to: '/drm-support' },
      { label: 'Platforms', to: '/drm-support#platforms' },
      { label: 'Security', to: '/security' },
      { label: 'Roadmap', to: '/roadmap' },
    ],
  },
  {
    title: 'Get started',
    links: [
      { label: 'Self-hosting', to: '/self-hosting' },
      { label: 'Cost calculator', to: '/cost-calculator' },
      { label: 'Compare', to: '/compare' },
      { label: 'Use cases', to: '/use-cases' },
      { label: 'Docs', to: DOCS_URL },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'GitHub', to: GITHUB_ORG },
      { label: 'Discord', to: '/faq#community' },
      { label: 'Contributing', to: `${GITHUB_REPO}/blob/main/CONTRIBUTING.md` },
      { label: 'Changelog', to: '/roadmap#changelog' },
      { label: 'Blog', to: '/blog' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/customers' },
      { label: 'Support plans', to: '/pricing' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Privacy', to: '/security' },
      { label: 'Security disclosure', to: '/security#disclosure' },
    ],
  },
]

/** FAQ row. `a: null` means the design has no answer copy yet. */
export interface FaqItem {
  q: string
  a: string | null
}
