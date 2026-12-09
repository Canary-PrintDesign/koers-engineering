const production = process.env.KOERS_DEPLOY_TARGET === 'production';
const branch = process.env.KOERS_CMS_BRANCH || process.env.CF_PAGES_BRANCH
  || (production ? 'master' : 'codex/eleventy-sveltia-preview');
const siteUrl = 'https://www.koers-eng.com';

if (production && branch !== 'master') {
  throw new Error('The production CMS must use the master branch.');
}

module.exports = {
  production,
  branch,
  siteUrl,
  previewUrl: process.env.KOERS_PREVIEW_URL || process.env.CF_PAGES_URL
    || (production ? siteUrl : 'http://localhost:3000'),
  authUrl: process.env.KOERS_CMS_AUTH_URL?.trim() || undefined,
};
