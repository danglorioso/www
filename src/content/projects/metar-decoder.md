---
title: "METAR Aviation Weather Decoder"
description: "An educational tool that decodes airport weather reports (METARs) into plain English. Look up the latest report for an airport, or paste in your own, and hover over any part to learn what it means."
startDate: 2025-07-29
endDate: 2025-09-04
status: "completed"
technologies: ["TypeScript", "React", "Next.js", "Regular Expressions", "Tailwind CSS", "Aviation Weather Center API", "Vercel"]
categories: ["Aviation"]
featured: true
draft: false
liveUrl: "https://metar.danglorioso.com"
githubUrl: "https://github.com/danglorioso/metar-decoder"
favicon: "metar.ico"
priority: 8
---

## Overview

Airports publish their weather in a dense code called METAR. A report like `KBOS 210754Z 21013KT 9SM -RA OVC065 16/15` is quick to read once you know it and impenetrable until you do. This tool translates it, and teaches you to read it along the way.

Search for an airport by code, name, or city to load its latest report, or paste in one of your own. Each part of the report is colored by what it describes, and hovering over it explains what it means.

## How the Decoder Works

The decoder is a table of regular expressions, and each entry has its own color, icon, and function that turns the match into plain English. It covers the basics, such as wind, visibility, clouds, temperature, and pressure, and also the remarks at the end of a report, which hold details like peak wind, lightning, and when rain started or stopped.

Some codes need context. Sea level pressure, for example, leaves off its leading digits, so the decoder works out both possible values and picks the more plausible one.

## Live Data

Reports come from the National Weather Service's Aviation Weather Center through a Next.js API route. The route checks each airport code against a list generated from the site's airport database, so made-up codes never reach the weather service. Responses are cached on Vercel's CDN for 10 minutes, and a slow request is dropped after 8 seconds.

## Development

I built most of it in August 2025. In December 2026, I came back to add the caching, code checks, and timeouts.
