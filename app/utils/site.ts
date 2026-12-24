// External destinations used across the site. Every URL here was checked to resolve (15 Dec 2026).
export const GITHUB_ORG = 'https://github.com/opendrm-org'
export const GITHUB_REPO = 'https://github.com/opendrm-org/opendrm'
export const GITHUB_ISSUES = `${GITHUB_REPO}/issues`
export const LICENSE_URL = `${GITHUB_REPO}/blob/main/LICENSE`
export const ARCHITECTURE_URL = `${GITHUB_REPO}/blob/main/docs/architecture.md`
export const CREDENTIALS_GUIDE_URL = `${GITHUB_REPO}/blob/main/docs/getting-drm-credentials.md`
export const SECURITY_REPORT_URL = `${GITHUB_REPO}/security/advisories/new`
export const PYTHON_HELPER_URL = 'https://github.com/opendrm-org/opendrm-python'
export const DOCS_URL = '/docs'

/** Current server version (cmd/opendrm/main.go). There are no tagged releases yet. */
export const VERSION = '0.1.0-dev'

export interface NavItem {
  label: string
  to: string
}

export const mainNav: NavItem[] = [
  { label: 'Product', to: '/product' },
  { label: 'DRM support', to: '/drm-support' },
  { label: 'Self-host', to: '/self-hosting' },
  { label: 'Cloud', to: '/cloud' },
  { label: 'Cost calculator', to: '/cost-calculator' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Docs', to: DOCS_URL },
  { label: 'Blog', to: '/blog' },
  { label: 'Roadmap', to: '/roadmap' },
]

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/product' },
      { label: 'How it works', to: '/#how-it-works' },
      { label: 'DRM support', to: '/drm-support' },
      { label: 'Players', to: '/drm-support#platforms' },
      { label: 'Security', to: '/security' },
      { label: 'Roadmap', to: '/roadmap' },
    ],
  },
  {
    title: 'Get started',
    links: [
      { label: 'Self-hosting', to: '/self-hosting' },
      { label: 'openDRM Cloud', to: '/cloud' },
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
      { label: 'Issues', to: GITHUB_ISSUES },
      { label: 'Python helper', to: PYTHON_HELPER_URL },
      { label: 'Releases', to: '/roadmap#changelog' },
      { label: 'Blog', to: '/blog' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'FAQ', to: '/faq' },
      { label: 'Pricing & license', to: '/pricing' },
      { label: 'LICENSE (BSL 1.1)', to: LICENSE_URL },
      { label: 'Security disclosure', to: '/security#disclosure' },
    ],
  },
]

/** FAQ row. `a: null` means the design has no answer copy yet. */
export interface FaqItem {
  q: string
  a: string | null
}
