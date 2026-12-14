# openDRM website

Source for the openDRM website (open-drm.com) and its documentation.

**Status:** this repository does not contain a website yet. It currently holds only this README. The site and docs are being built; nothing is published from here, and docs.open-drm.com does not exist yet.

openDRM is a self-hosted DRM license server, key store and policy engine. Today it serves ClearKey licenses (the W3C EME exchange) and HLS AES-128 keys, with signed playback tokens. Widevine and FairPlay are on the roadmap. The product itself lives in [opendrm-org/opendrm](https://github.com/opendrm-org/opendrm).

## Getting started

There is nothing to build or run in this repository yet. To try openDRM itself, follow the instructions in [opendrm-org/opendrm](https://github.com/opendrm-org/opendrm).

## Contributing

Fixes to copy and typos are welcome.

1. Fork the repo and create a branch from `main`.
2. Make your change.
3. Open a pull request that says what changed and why.

For bugs or feature requests in openDRM itself, open an issue in [opendrm-org/opendrm](https://github.com/opendrm-org/opendrm/issues), not here.

## Related repositories

### Core

| Repo | Description |
| --- | --- |
| [opendrm](https://github.com/opendrm-org/opendrm) | Self-hosted DRM: license server, key store and policy engine. Phase 1 serves ClearKey and HLS AES-128; Widevine and FairPlay are on the roadmap. Free for one organization (BSL 1.1, terms pending legal review). |

### SDKs (Apache-2.0)

| Repo | Description |
| --- | --- |
| [opendrm-js](https://github.com/opendrm-org/opendrm-js) | JavaScript packages (planned, not yet published) |
| [opendrm-python](https://github.com/opendrm-org/opendrm-python) | Python SDK: sign playback tokens |
| [opendrm-go](https://github.com/opendrm-org/opendrm-go) | Go SDK (planned, not yet published) |
| [opendrm-android](https://github.com/opendrm-org/opendrm-android) | Android SDK for Media3/ExoPlayer (planned, not yet published) |
| [opendrm-ios](https://github.com/opendrm-org/opendrm-ios) | iOS, iPadOS and tvOS SDK (planned, not yet published) |
| [opendrm-flutter](https://github.com/opendrm-org/opendrm-flutter) | SDK for Flutter (planned, not yet published) |

### Deployment and tooling

| Repo | Description |
| --- | --- |
| [helm-charts](https://github.com/opendrm-org/helm-charts) | Helm charts for Kubernetes (planned) |
| [terraform-provider-opendrm](https://github.com/opendrm-org/terraform-provider-opendrm) | Terraform provider (planned) |
| [package-action](https://github.com/opendrm-org/package-action) | GitHub Action for packaging in CI (planned) |
| [homebrew-tap](https://github.com/opendrm-org/homebrew-tap) | Homebrew tap (planned; no release yet) |

### Examples

| Repo | Description |
| --- | --- |
| [examples](https://github.com/opendrm-org/examples) | Runnable examples (planned) |
| [starter-app](https://github.com/opendrm-org/starter-app) | Reference streaming app (planned) |

See all repositories at [github.com/opendrm-org](https://github.com/opendrm-org).
