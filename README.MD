# openDRM website

Source for [open-drm.com](https://open-drm.com), the openDRM marketing site, and [docs.open-drm.com](https://docs.open-drm.com), the documentation.

- **Marketing site:** [Nuxt](https://nuxt.com)
- **Docs:** [VitePress](https://vitepress.dev)

openDRM is a self-hosted DRM platform: license server, key store, policy engine and packager for Widevine, FairPlay and PlayReady. The product itself lives in [opendrm-org/opendrm](https://github.com/opendrm-org/opendrm).

## Getting started

Requirements: Node.js 20 or later and npm.

```bash
git clone https://github.com/opendrm-org/website.git
cd website
npm install
```

### Marketing site (Nuxt)

```bash
npm run dev        # dev server at http://localhost:3000
npm run build      # production build
npm run generate   # static build into .output/public
npm run preview    # serve the production build locally
```

```
# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

```

### Docs (VitePress)

```bash
npm run docs:dev       # dev server at http://localhost:5173
npm run docs:build     # static build
npm run docs:preview   # serve the docs build locally
```

## Contributing

Fixes to copy, typos and docs are welcome.

1. Fork the repo and create a branch from `main`.
2. Make your change and check it locally with the dev server.
3. Open a pull request that says what changed and why.

For bugs or feature requests in openDRM itself, open an issue in [opendrm-org/opendrm](https://github.com/opendrm-org/opendrm/issues), not here.

## Related repositories

### Core

| Repo | Description |
| --- | --- |
| [opendrm](https://github.com/opendrm-org/opendrm) | Self-hosted DRM: license server, key store, policy engine and packager for Widevine, FairPlay, PlayReady. Free for one organization (BSL 1.1). |

### SDKs (Apache-2.0)

| Repo | Description |
| --- | --- |
| [opendrm-js](https://github.com/opendrm-org/opendrm-js) | JavaScript packages: `@opendrm/node`, `@opendrm/web`, `@opendrm/react`, `@opendrm/vue`, `@opendrm/expo` |
| [opendrm-python](https://github.com/opendrm-org/opendrm-python) | Python SDK and `django-opendrm`: sign playback tokens and call the admin API |
| [opendrm-go](https://github.com/opendrm-org/opendrm-go) | Go SDK: playback tokens and admin API client |
| [opendrm-android](https://github.com/opendrm-org/opendrm-android) | Android SDK for Media3/ExoPlayer: Widevine, tokens, offline downloads |
| [opendrm-ios](https://github.com/opendrm-org/opendrm-ios) | OpenDRMKit: SDK for iOS, iPadOS and tvOS with FairPlay and AVContentKeySession |
| [opendrm-flutter](https://github.com/opendrm-org/opendrm-flutter) | SDK for Flutter |

### Deployment and tooling

| Repo | Description |
| --- | --- |
| [helm-charts](https://github.com/opendrm-org/helm-charts) | Helm charts for running openDRM on Kubernetes |
| [terraform-provider-opendrm](https://github.com/opendrm-org/terraform-provider-opendrm) | Terraform provider: titles, policies, keys and webhooks as code |
| [package-action](https://github.com/opendrm-org/package-action) | GitHub Action to package and protect video in CI |
| [homebrew-tap](https://github.com/opendrm-org/homebrew-tap) | `brew install opendrm-org/tap/opendrm` |

### Examples

| Repo | Description |
| --- | --- |
| [examples](https://github.com/opendrm-org/examples) | Runnable examples: Shaka + Django, Expo, Next.js, MediaConvert + SPEKE |
| [starter-app](https://github.com/opendrm-org/starter-app) | Reference streaming app (Nuxt + Expo) built on openDRM |

See all repositories at [github.com/opendrm-org](https://github.com/opendrm-org).
