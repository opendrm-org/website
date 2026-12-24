// Every way to use openDRM, shown on /pricing and (Cloud only) on /cloud.
//
// openDRM Cloud is not live yet. Cloud prices and limits are NOT approved: while
// `placeholder` is true the card shows "To be announced" and a "Coming soon" tag.
// To publish a plan, set `price`, confirm the limits and set `placeholder: false`.
//
// Never add a per-license, per-play or per-device price here.

import { GITHUB_ISSUES } from '~/utils/site'

export type PlanKind = 'self-hosted' | 'cloud' | 'enterprise'

export interface Plan {
  kind: PlanKind
  tier: string
  price: string
  per: string | null
  placeholder: boolean
  desc: string
  features: string[]
  cta: string
  to: string
  featured: boolean
}

export const plans: Plan[] = [
  {
    kind: 'self-hosted',
    tier: 'SELF-HOSTED',
    price: 'Free',
    per: null,
    placeholder: false,
    desc: 'Production use by a single organization (one legal entity and the affiliates it controls). BSL 1.1 Additional Use Grant.',
    features: [
      'For video your organization owns or is licensed to distribute',
      'You do not host, operate or manage it for any third party',
      'You serve one tenant per deployment',
      'You do not offer it, or a product whose value derives substantially from it, as a hosted, managed, embedded or white-labelled service',
      "A contractor may run it for a client, in the client's own infrastructure, serving only that client",
      'Each version becomes Apache-2.0 four years after its first public release',
    ],
    cta: 'How to self-host',
    to: '/self-hosting',
    featured: true,
  },
  {
    kind: 'cloud',
    tier: 'CLOUD · STARTER',
    price: 'To be announced',
    per: null,
    placeholder: true,
    desc: 'We run openDRM for you. One production instance on its own hostname.',
    features: [
      'The same source-available server you can self-host',
      'Up to 2,000 streams at once (not final)',
      '3 team members and one region (not final)',
      'One flat monthly price, never counted per viewer',
    ],
    cta: 'Ask on GitHub issues',
    to: GITHUB_ISSUES,
    featured: false,
  },
  {
    kind: 'cloud',
    tier: 'CLOUD · GROWTH',
    price: 'To be announced',
    per: null,
    placeholder: true,
    desc: 'Production and staging instances for a team.',
    features: [
      'Everything in Starter',
      'A staging instance beside production',
      'Up to 20,000 streams at once (not final)',
      'Unlimited team members (not final)',
    ],
    cta: 'Ask on GitHub issues',
    to: GITHUB_ISSUES,
    featured: false,
  },
  {
    kind: 'enterprise',
    tier: 'ENTERPRISE',
    price: 'By agreement',
    per: null,
    placeholder: false,
    desc: 'A commercial license from the Licensor, Shipscale Software Solutions Private Limited.',
    features: [
      'Needed for any production use beyond the grant',
      'For example: more than one tenant from one deployment, or hosting openDRM for third parties',
      'Support with an agreed response time',
      'Help applying for your own DRM credentials',
      'No published terms or contact address yet',
    ],
    cta: 'Ask on GitHub issues',
    to: GITHUB_ISSUES,
    featured: false,
  },
]
