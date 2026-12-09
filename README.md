# Koers Engineering

Source for [Koers & Associates Engineering](https://www.koers-eng.com/). Eleventy renders the public site. Sveltia CMS at `/admin/` saves edits and uploads to GitHub.

## Development

With Node.js 24 and npm, run `npm ci` and `npm run dev`. The local site runs at `http://localhost:3000`.

Use `npm run build` to generate `dist/` and `npm run check:site` to check public routes, assets and portfolio filters. The **Build site** workflow runs both checks on pull requests and on pushes to the migration branch and `master`, and retains the generated site as a build artifact.

## GitHub Pages staging

In the repository's **Settings → Pages**, select **GitHub Actions** as the publishing source. The **Deploy staging to GitHub Pages** workflow builds and deploys pushes to `codex/eleventy-sveltia-preview`. Its deployment job links to the preview. The site also supports GitHub's default project URL under `/koers-engineering/`.

To use `staging.koers-eng.com`, add it as the custom domain in the repository's Pages settings, then point a DNS-only CNAME named `staging` to `canary-printdesign.github.io`. The workflow picks up the new base URL on the next deployment.

## Browser sign-in

Deploy the [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) to a firm-controlled Cloudflare Worker and create a firm-controlled GitHub App installed on this repository only. Use the Worker's `/callback` as the GitHub App callback. The simple CMS workflow needs repository **Contents** read/write and **Metadata** read. If branch rules require pull requests on the target branch, switch to Sveltia's editorial workflow and grant **Pull requests** read/write before onboarding editors.

Set the app's client ID and secret on the Worker, using a Worker secret for the client secret. Set `ALLOWED_DOMAINS` to match the exact CMS hostname or hostnames approved for sign-in. Set the repository Actions variable `KOERS_CMS_AUTH_URL` to the Worker's base HTTPS URL and redeploy. Give each editor GitHub write access to the repository and have them use their own account. Until the authenticator URL is configured, the CMS offers access-token sign-in for developer testing.

## Production

Use `KOERS_DEPLOY_TARGET=production` and set `KOERS_CMS_AUTH_URL` in the approved production deployment environment. A production build uses `master`, enables public indexing, and points to `https://www.koers-eng.com/`. Staging builds block indexing and target the staging branch. Confirm the production origin and deployment trigger with the hosting owner before enabling production publishing.

[Staff editing guide](docs/editing.md)
