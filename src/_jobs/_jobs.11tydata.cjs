const { basename } = require('node:path');

module.exports = {
  layout: 'job.html',
  class: 'services',
  eleventyComputed: {
    permalink: ({ page }) => `/careers/${basename(page.inputPath, '.md')}/`,
  },
};
