import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://luclenne.github.io',
  base: '/GridlineLabs',
  trailingSlash: 'ignore',
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: true
    }
  }
});
