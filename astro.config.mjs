import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  output: 'server',
  // It covers the look switcher at the bottom of /looks.
  devToolbar: { enabled: false },
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  integrations: [react(), mdx()]
});