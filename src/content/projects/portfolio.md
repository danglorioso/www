---
title: "DG Portfolio Website"
description: "My personal website, home to my projects, blog, and experience. Built with Astro."
startDate: 2024-08-25
status: "in-progress"
technologies: ["Astro", "TypeScript", "React", "Tailwind CSS", "MDX", "Vercel"]
categories: ["Web Development"]
githubUrl: "https://github.com/danglorioso/www"
liveUrl: "https://danglorioso.com/"
favicon: "www.ico"
priority: 10
---

## Overview

This is the site you're on: a home for my projects, blog, and experience. I bought the domain years ago and went through a WordPress blog and plenty of "coming soon" pages before launching this version in December 2025. I wrote about it in [New Year, New Site!](/blog/new-year-new-site)

## How It's Built

- **Astro:** pages arrive as plain HTML, with small scripts for the interactive parts. React loads only where it's needed, like the charts in blog posts.
- **Content in Markdown:** projects and blog posts are Markdown files. Each one is checked against a schema when the site builds, so a missing date or broken link format fails the build instead of reaching the page.
- **Styling:** a blueprint look built mostly with plain CSS.

## GitHub Activity

The grid of my GitHub contributions arrives with the page as a saved copy. A small script then swaps in the latest numbers and keeps them in your browser for an hour. If GitHub doesn't answer, the saved copy stays, labeled with its date.
