const { basename } = require('node:path');

module.exports = {
  layout: 'content-page.html',
  eleventyComputed: {
    permalink: ({ page }) => `/pages/${basename(page.inputPath, '.md')}/`,
  },
};
