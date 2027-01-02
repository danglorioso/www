---
title: "Scott Glorioso Website"
description: "A website for musician and producer Scott Glorioso, with a built-in music player, pages for every album and song, and live performances."
startDate: 2025-01-08
endDate: 2025-07-14
status: "completed"
technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"]
categories: ["Web Development", "Client Work"]
featured: false
draft: false
liveUrl: "https://scottglorioso.com"
githubUrl: "https://github.com/danglorioso/scottglorioso.com"
favicon: "sg.ico"
priority: 6
---

## Overview

Scott Glorioso is a musician and producer. His site is a home for his music, with pages for every album and song, a list of live performances, and links to the streaming services.

## Features

- **Music that keeps playing:** songs play right on the site, and the player stays with you as you move between pages, with previous and next buttons.
- **A page for every song:** lyrics, credits, release details, and where to stream it.
- **Live performances:** dates and descriptions with YouTube videos.
- **Short links:** addresses like `/spotify` and `/apple-music` lead to his streaming profiles.

## How It's Built

The site is a Next.js app written in TypeScript. Albums, songs, and performances are kept in typed data files, and the pages are generated from them. Adding a song means adding one entry and its audio file, with no new page to design.

The player is a single audio element in the site's outer layout, which is why the music doesn't stop when the page changes. It loads only a small summary of each song, leaving lyrics and credits out of what visitors download up front.

## Development

I built the site between January and July 2025. I still maintain it, and in December 2026 I added the shared player and refreshed the design, especially on phones.
