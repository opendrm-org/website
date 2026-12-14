# Deploying to Cloudflare Pages

This repo builds to a plain static directory. There is no runtime, no server code and no secrets.

| Setting | Value |
| --- | --- |
| Build command | `node build.mjs` |
| Build output directory | `dist` |
| Root directory | `/` (repo root) |
| Framework preset | None |
| Environment variable | `NODE_VERSION=20` (the build uses only Node built-ins; Node 18+ works) |
| Production branch | `main` |

Local build and checks:

```bash
node build.mjs                      # writes dist/
node scripts/check-links.mjs        # internal links and anchors
node scripts/check-links.mjs --external   # also fetches external links
node scripts/serve.mjs 8788         # preview at http://localhost:8788
```

## Connect the repo (no API token needed)

Cloudflare's Git integration needs a person to sign in to the Cloudflare dashboard (the account that owns the open-drm.com zone) and to approve the Cloudflare GitHub app for the `opendrm-org` organization. No token has to be created or stored.

1. Cloudflare dashboard, Workers & Pages, Create, Pages, Connect to Git.
2. Authorize the Cloudflare Pages GitHub app for `opendrm-org` (an org owner must approve it) and select `opendrm-org/website`.
3. Enter the settings from the table above and save. Name the project, for example `opendrm-site`; the preview URL will be `<project>.pages.dev`.
4. Every pull request then gets its own preview URL, which QA can use before anything is pointed at the real domain.

The alternative is a direct upload with `npx wrangler pages deploy dist --project-name <project>`. That needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` environment variables, so use the Git integration unless a token has been issued deliberately.

## Point the domain at the site (after QA passes; changes live DNS)

State on 14 Dec 2026: nameservers are Cloudflare's. `open-drm.com` has two proxied A records at the apex whose origin is a registrar parking page (call them <parking-ip-1> and <parking-ip-2>; read the actual values from the zone's DNS page), and `www` is a proxied CNAME to the apex. The apex does not serve this site. `docs.open-drm.com` does not exist (NXDOMAIN).

1. In the Pages project, Custom domains, Set up a custom domain, enter `open-drm.com`.
2. Cloudflare will refuse or warn if a conflicting record exists. In the zone's DNS page, delete the two apex A records (<parking-ip-1> and <parking-ip-2>), noting their exact values first for rollback. Expect the apex to show an error until step 3 completes.
3. Let Cloudflare create the record it proposes: a proxied CNAME for the apex pointing at `<project>.pages.dev` (CNAME flattening). Wait for the domain status to become Active and the certificate to issue.
4. Decide about `www`. Either add `www.open-drm.com` as a second custom domain on the project (replace the existing `www` record), or keep it and add a redirect rule to the apex.
5. For docs, the content lives at `/docs/` on the apex. To make `docs.open-drm.com` work, add a proxied placeholder record (type AAAA, name `docs`, value `100::`), then a Redirect Rule: when hostname equals `docs.open-drm.com`, redirect (301, dynamic) to `concat("https://open-drm.com/docs", http.request.uri.path)`. Alternatively add `docs.open-drm.com` as a custom domain on the project; it will then serve the landing page at its root, with the docs under `/docs/`.
6. Verify: `curl -sI https://open-drm.com/` returns 200, `https://open-drm.com/docs/` returns 200, `https://docs.open-drm.com/` redirects to `/docs/`, and an unknown path returns the 404 page.

Rollback: in Pages, Deployments, pick the previous deployment and roll back; or recreate the two apex A records from the values noted in step 2.
