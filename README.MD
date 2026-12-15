# openDRM website

Source for the openDRM marketing site and its documentation (`/docs`), built with [Nuxt](https://nuxt.com). Docs pages are plain HTML in `app/data/docs/`.

openDRM is a self-hosted DRM license server, key store and policy engine. Phase 1 serves ClearKey licenses (the W3C EME exchange) and HLS AES-128 keys to players that present a playback token your backend signed. Widevine and FairPlay are on the roadmap; there is no packager yet. The product itself lives in [opendrm-org/opendrm](https://github.com/opendrm-org/opendrm).

## Getting started

Requirements: Node.js and npm.

```bash
git clone https://github.com/opendrm-org/website.git
cd website
npm install
```

```bash
npm run dev        # dev server at http://localhost:3000
npm run build      # production build
npm run generate   # static build into .output/public
npm run preview    # serve the production build locally
```

Every claim the site makes about the product must be true at the current commit of [opendrm-org/opendrm](https://github.com/opendrm-org/opendrm). Planned work is labelled with its phase from [docs/architecture.md](https://github.com/opendrm-org/opendrm/blob/main/docs/architecture.md), never with a version or a date.

## Contributing

Fixes to copy and typos are welcome.

1. Fork the repo and create a branch from `main`.
2. Make your change and check it locally with `npm run dev`.
3. Open a pull request that says what changed and why.

For bugs or feature requests in openDRM itself, open an issue in [opendrm-org/opendrm](https://github.com/opendrm-org/opendrm/issues), not here.

## Related repositories

### Core

| Repo | Description |
| --- | --- |
| [opendrm](https://github.com/opendrm-org/opendrm) | Self-hosted DRM: license server, key store and policy engine. Phase 1 serves ClearKey and HLS AES-128; Widevine and FairPlay are on the roadmap. Free for one organization (BSL 1.1; LICENSING.md is a draft pending legal review). |

### SDKs (Apache-2.0)

| Repo | Description |
| --- | --- |
| [opendrm-python](https://github.com/opendrm-org/opendrm-python) | Python helper that signs playback tokens (`playback_token`). Not on PyPI yet. |
| [opendrm-js](https://github.com/opendrm-org/opendrm-js) | JavaScript packages (planned, not yet published) |
| [opendrm-go](https://github.com/opendrm-org/opendrm-go) | Go SDK (planned, not yet published) |
| [opendrm-android](https://github.com/opendrm-org/opendrm-android) | Android SDK (planned, not yet published) |
| [opendrm-ios](https://github.com/opendrm-org/opendrm-ios) | iOS, iPadOS and tvOS SDK (planned, not yet published) |
| [opendrm-flutter](https://github.com/opendrm-org/opendrm-flutter) | SDK for Flutter (planned, not yet published) |

### Deployment and tooling

| Repo | Description |
| --- | --- |
| [helm-charts](https://github.com/opendrm-org/helm-charts) | Helm charts (planned; empty) |
| [terraform-provider-opendrm](https://github.com/opendrm-org/terraform-provider-opendrm) | Terraform provider (planned; empty) |
| [package-action](https://github.com/opendrm-org/package-action) | GitHub Action for packaging in CI (planned; empty) |
| [homebrew-tap](https://github.com/opendrm-org/homebrew-tap) | Homebrew tap (planned; no release yet) |

### Examples

| Repo | Description |
| --- | --- |
| [examples](https://github.com/opendrm-org/examples) | Runnable examples (planned; empty) |
| [starter-app](https://github.com/opendrm-org/starter-app) | Reference streaming app (planned; empty) |

See all repositories at [github.com/opendrm-org](https://github.com/opendrm-org).
