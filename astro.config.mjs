import { execSync } from 'node:child_process';
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";

// The day of the last commit, for the footer. Without Git, it's the day of the build.
let updated = new Date().toISOString();
try {
  updated = execSync('git log -1 --format=%cI', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || updated;
} catch {}

// https://astro.build/config
export default defineConfig({
  site: 'https://danglorioso.com',
  output: 'server',
  vite: { define: { 'import.meta.env.UPDATED': JSON.stringify(updated) } },
  // It covers the look switcher at the bottom of /looks.
  devToolbar: { enabled: false },
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  integrations: [react(), mdx()]
});