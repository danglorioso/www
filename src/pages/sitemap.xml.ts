// Every page worth finding, for search engines. New projects and posts are added on their own.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { projects } from "../data/projects";

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const works = (await getCollection("projects", ({ data }) => data.draft !== true)).filter((e) => projects[e.id]).map((e) => `/projects/${e.id}`);
  const posts = (await getCollection("blog", ({ data }) => data.draft !== true)).map((e) => `/blog/${e.id}`);
  const urls = ["/", "/about", "/projects", "/blog", "/contact", ...works, ...posts].map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`, { headers: { "Content-Type": "application/xml" } });
};
