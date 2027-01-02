---
title: "Lyrics Search Engine - Hooked On"
description: "A lyric search tool that finds every line where an artist uses a particular word or phrase. Still in development."
startDate: 2025-03-21
status: "in-progress"
technologies: ["Next.js", "React", "TypeScript", "Genius API", "Cheerio", "Tailwind CSS", "Vercel"]
categories: ["Entertainment"]
featured: false
draft: false
liveUrl: "https://lyrics.danglorioso.com"
githubUrl: "https://github.com/danglorioso/lyrics"
favicon: "lyrics.ico"
priority: 5
---

## Overview

Hooked On answers a simple question: which of an artist's songs use a certain word? Choose an artist, type a word or phrase, and it looks through their most popular songs. Each match comes back with the lines around it and the part of the song it's from, such as the chorus or a verse.

## How It Works

1. Artist search uses the Genius API.
2. A Next.js API route gets up to 100 of the artist's songs, most popular first.
3. The API doesn't include lyrics, so the server loads each song's page, four at a time, and extracts the text with Cheerio.
4. Every line is checked for the keyword, and matches are returned with the lines before and after.

## Where It Stands

Getting the lyrics reliably has been the hard part. I've tried several approaches since I started in March 2025, including proxies, the mobile site, and smaller batches. Searches on the live site currently come back empty, so the next step is finding a dependable source.
