import { HtmlBasePlugin } from '@11ty/eleventy';
import { existsSync } from 'node:fs';
import { load } from 'js-yaml';
import markdownIt from 'markdown-it';
import { parseFragment, serializeOuter } from 'parse5';

const markdown = markdownIt({ html: true, typographer: true });
const projectAssetRoot = '/assets/images/projects/';

function sourceAssetExists(url) {
  return existsSync(`src${url}`);
}

function projectPhoto(slug) {
  const base = `${projectAssetRoot}${slug}`;
  return ['main.jpg', 'thumbnail.jpg'].map(name => `${base}/${name}`).find(sourceAssetExists);
}

function projectThumbnail(project, slug) {
  const thumbnail = `${projectAssetRoot}${slug}/thumbnail.jpg`;
  if (sourceAssetExists(thumbnail) && (!project.photo || project.photo === projectPhoto(slug))) {
    return thumbnail;
  }
  return project.photo || projectPhoto(slug);
}

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.setLiquidOptions({ jekyllInclude: true, dynamicPartials: false });
  config.setLibrary('md', markdown);
  config.addDataExtension('yml', contents => load(contents));
  config.addFilter('markdown', value => markdown.render(value || ''));
  config.addFilter('hasSourceAsset', sourceAssetExists);
  config.addFilter('projectPhoto', (photo, slug) => photo || projectPhoto(slug));
  config.addFilter('projectSections', (html, slug) => {
    if (!sourceAssetExists(`${projectAssetRoot}${slug}/1.jpg`)) return [html];

    return parseFragment(html).childNodes
      .filter(node => node.nodeName !== '#text' || node.value.trim())
      .map(node => serializeOuter(node));
  });

  config.addCollection('projects', collection => collection.getFilteredByGlob('src/_projects/*.md')
    .sort((a, b) => a.fileSlug.localeCompare(b.fileSlug, 'en'))
    .map(entry => ({
      ...entry.data,
      slug: entry.fileSlug,
      url: entry.url,
      thumbnail: projectThumbnail(entry.data, entry.fileSlug),
    })));

  config.addCollection('activeJobs', collection => collection.getFilteredByGlob('src/_jobs/*.md')
    .filter(({ data }) => data.status === 'active' || (data.status == null && data.listed === true))
    .sort((a, b) => a.fileSlug.localeCompare(b.fileSlug, 'en')));

  config.addCollection('services', collection => collection.getFilteredByGlob('src/_services/*.md')
    .sort((a, b) => a.fileSlug.localeCompare(b.fileSlug, 'en')));

  for (const directory of ['fonts', 'icons', 'images', 'pdf']) {
    config.addPassthroughCopy(`src/assets/${directory}`);
  }
  config.addPassthroughCopy('src/favicon');
  config.addPassthroughCopy('src/favicon.ico');
  config.addPassthroughCopy('src/humans.txt');
  config.addPassthroughCopy('src/admin/koers.css');
  config.addPassthroughCopy('src/admin/job-status.js');
  config.addPassthroughCopy({
    'node_modules/@sveltia/cms/dist/sveltia-cms.js': 'admin/sveltia-cms.js',
    'node_modules/@sveltia/cms/dist/chunks': 'admin/chunks',
  });

  return {
    pathPrefix: process.env.KOERS_PATH_PREFIX || '/',
    dir: { input: 'src', output: 'dist', layouts: '_layouts' },
    htmlTemplateEngine: 'liquid',
    markdownTemplateEngine: false,
    templateFormats: ['html', 'liquid', 'md', '11ty.js'],
  };
}
