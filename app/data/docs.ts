// Documentation pages served at /docs (Paper artboards "docs.open-drm.com — …").
// Bodies are plain HTML in app/data/docs/, carried over from the static docs site
// (opendrm-org/website PR #2). Every statement is pinned to opendrm-org/opendrm @ 7237255
// and links to the source file and line it comes from. The FairPlay, Admin API and Postgres mode
// pages are pinned to 7c09568 (opendrm-org/opendrm PRs #1 and #3); re-pin them after those merge.
import quickstart from './docs/quickstart.html?raw'
import clearkeyLicenseApi from './docs/clearkey-license-api.html?raw'
import hlsKeyApi from './docs/hls-key-api.html?raw'
import tokensAndPolicies from './docs/tokens-and-policies.html?raw'
import limitations from './docs/limitations.html?raw'
import requestFlow from './docs/request-flow.html?raw'
import fairplay from './docs/fairplay.html?raw'
import adminApi from './docs/admin-api.html?raw'
import postgresMode from './docs/postgres-mode.html?raw'

export interface DocPage {
  slug: string
  title: string
  description: string
  /** Sidebar group, also the first breadcrumb step. */
  group: string
  /** Source file in this repo, for "Edit this page on GitHub". */
  file: string
  html: string
}

export const docPages: DocPage[] = [
  {
    slug: 'quickstart',
    title: 'Quickstart',
    description: 'Build openDRM, create a content key, mint a playback token and request a ClearKey license on your own machine.',
    group: 'Getting started',
    file: 'quickstart.html',
    html: quickstart,
  },
  {
    slug: 'clearkey-license-api',
    title: 'ClearKey license API',
    description: 'Reference for POST /v1/license/clearkey in openDRM: request, response, errors and real examples.',
    group: 'API reference',
    file: 'clearkey-license-api.html',
    html: clearkeyLicenseApi,
  },
  {
    slug: 'hls-key-api',
    title: 'HLS key API',
    description: 'Reference for GET /v1/hls-key/{kid} in openDRM: delivering HLS AES-128 keys to Safari and iOS players.',
    group: 'API reference',
    file: 'hls-key-api.html',
    html: hlsKeyApi,
  },
  {
    slug: 'fairplay',
    title: 'FairPlay Streaming',
    description: 'FairPlay Streaming licenses in openDRM for Safari, iPhone, iPad and Apple TV: credentials, the KSM, configuration, packaging and endpoints.',
    group: 'API reference',
    file: 'fairplay.html',
    html: fairplay,
  },
  {
    slug: 'admin-api',
    title: 'Admin API',
    description: 'Reference for the openDRM admin API in Postgres mode: tenants, hosts, policies, keys, FairPlay credentials, usage and events.',
    group: 'API reference',
    file: 'admin-api.html',
    html: adminApi,
  },
  {
    slug: 'tokens-and-policies',
    title: 'Tokens and policies',
    description: 'How openDRM playback tokens are formed and verified, how policies are configured, and the server configuration file.',
    group: 'Configure',
    file: 'tokens-and-policies.html',
    html: tokensAndPolicies,
  },
  {
    slug: 'postgres-mode',
    title: 'Postgres mode',
    description: 'Run openDRM on Postgres: tenants, the admin API, signed webhooks and daily usage, and how to move keys over from file mode.',
    group: 'Configure',
    file: 'postgres-mode.html',
    html: postgresMode,
  },
  {
    slug: 'limitations',
    title: 'Limitations',
    description: 'What openDRM does not support yet: DRM systems, packaging, console, SDKs, deployment tooling and operational limits.',
    group: 'Before you deploy',
    file: 'limitations.html',
    html: limitations,
  },
]

/** "How a request is handled", shown on the docs home. */
export const requestFlowHtml = requestFlow

export const DOCS_SOURCE_COMMIT = '72372550da8586a8714e66224ea534d43eddb4a2'

export interface DocNavGroup {
  label: string
  items: { title: string; to: string }[]
}

/** Sidebar: an Overview entry, then the pages in their groups, in reading order. */
export const docNav: DocNavGroup[] = (() => {
  const groups: DocNavGroup[] = [{ label: 'Getting started', items: [{ title: 'Overview', to: '/docs' }] }]
  for (const page of docPages) {
    let group = groups.find((g) => g.label === page.group)
    if (!group) {
      group = { label: page.group, items: [] }
      groups.push(group)
    }
    group.items.push({ title: page.title, to: `/docs/${page.slug}` })
  }
  return groups
})()

export function findDoc(slug: string): DocPage | undefined {
  return docPages.find((p) => p.slug === slug)
}

/** Reading order for the Previous / Next links: Overview, then docPages. */
export function neighbours(slug: string) {
  const order = [{ title: 'Overview', to: '/docs' }, ...docPages.map((p) => ({ title: p.title, to: `/docs/${p.slug}` }))]
  const i = order.findIndex((o) => o.to === `/docs/${slug}`)
  return { prev: i > 0 ? order[i - 1] : undefined, next: i >= 0 && i < order.length - 1 ? order[i + 1] : undefined }
}

/** Headings for "On this page": every h2 with an id. */
export function headingsOf(html: string): { id: string; text: string }[] {
  return [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => ({
    id: m[1]!,
    text: m[2]!.replace(/<[^>]+>/g, ''),
  }))
}

const LANG_LABEL: Record<string, string> = { json: 'json', python: 'python' }

/**
 * Wraps each <pre> in the Paper code block: a dark bar with the language and a Copy button.
 * The language comes from a lang-* class, else from the first line (HTTP response, playlist, shell).
 */
export function withCodeBars(html: string): string {
  return html.replace(/<pre><code(?: class="lang-([a-z]+)")?>([\s\S]*?)<\/code><\/pre>/g, (_, lang: string | undefined, code: string) => {
    const first = code.trimStart()
    const label = lang
      ? (LANG_LABEL[lang] ?? lang)
      : first.startsWith('HTTP/')
        ? 'http'
        : first.startsWith('#EXT')
          ? 'm3u8'
          : 'shell'
    return (
      `<div class="code-block"><div class="code-bar"><span class="code-lang">${label}</span>` +
      `<button type="button" class="code-copy" data-copy>Copy</button></div>` +
      `<pre><code>${code}</code></pre></div>`
    )
  })
}
