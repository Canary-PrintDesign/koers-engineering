module.exports = {
  layout: 'project-page.html',
  eleventyComputed: {
    permalink: ({ page }) => `/projects/${page.fileSlug}/`,
  },
};
