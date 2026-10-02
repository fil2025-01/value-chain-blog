// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { githubAlerts } from './src/plugins/github-alerts.mjs';

// https://astro.build/config
export default defineConfig({
  // TODO: update once hosting/domain is decided
  site: 'https://example.com',
  integrations: [sitemap()],
  markdown: {
    // Render GitHub-style alerts (> [!NOTE], > [!TIP], ...) as callouts
    processor: satteri({ hastPlugins: [githubAlerts] })
  }
});