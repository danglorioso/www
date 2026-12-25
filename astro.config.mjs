import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  // Pages are prerendered to static HTML served straight from the CDN.
  // Routes that need the server opt out with `export const prerender = false`
  // (the API routes, and the pages that render GitHub activity).
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  // Fetch a page's HTML when its link is hovered/tapped, so navigation is instant
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover'
  },
  integrations: [react(), mdx()]
});