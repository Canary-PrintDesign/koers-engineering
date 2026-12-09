# Koers Engineering

Source for [Koers & Associates Engineering](https://www.koers-eng.com/). Eleventy renders the public site. Sveltia CMS at `/admin/` saves edits and uploads to GitHub.

## Development

With Node.js 24 and npm, run `npm ci` and `npm run dev`. The local site runs at `http://localhost:3000`.

Use `npm run build` to generate `dist/` and `npm run check:site` to check public routes, assets and portfolio filters. The **Build site** workflow runs both checks on pull requests and on pushes to the migration branch and `master`, and retains the generated site as a build artifact.

## Cloudflare Pages staging

Connect a separate Pages project to `Canary-PrintDesign/koers-engineering`. Select `codex/eleventy-sveltia-preview` as that project's production branch so that `staging.koers-eng.com` tracks it. Use the repository root, `npm run build && npm run check:site` as the build command, and `dist` as the output directory. Set `NODE_VERSION=24` and `KOERS_PREVIEW_URL=https://staging.koers-eng.com`. The generated CMS uses the branch supplied by Cloudflare. A staging publish should create a commit and trigger both GitHub Actions and a new Pages deployment.

## Browser sign-in

Deploy the [Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) to a firm-controlled Cloudflare Worker and create a firm-controlled GitHub App installed on this repository only. Use the Worker's `/callback` as the GitHub App callback. The simple CMS workflow needs repository **Contents** read/write and **Metadata** read. If branch rules require pull requests on the target branch, switch to Sveltia's editorial workflow and grant **Pull requests** read/write before onboarding editors.

Set the app's client ID and secret on the Worker, using a Worker secret for the client secret. Set `ALLOWED_DOMAINS` to match the exact CMS hostname or hostnames approved for sign-in. Set the Pages build variable `KOERS_CMS_AUTH_URL` to the Worker's base HTTPS URL and redeploy. Give each editor GitHub write access to the repository and have them use their own account. Until the authenticator URL is configured, the CMS offers access-token sign-in for developer testing.

## Production

Use `KOERS_DEPLOY_TARGET=production` and set `KOERS_CMS_AUTH_URL` in the approved production deployment environment. A production build uses `master`, enables public indexing, and points to `https://www.koers-eng.com/`. Staging builds block indexing and target the staging branch. Confirm the production origin and deployment trigger with the hosting owner before enabling production publishing.

[Staff editing guide](docs/editing.md)
