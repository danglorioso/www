---
title: "Contrails - 3D Flight Visualization Map"
description: "An interactive 3D map of every flight I've logged, built from FlightRadar24 exports, with altitude drawn to show each climb, cruise, and descent."
startDate: 2026-06-28
endDate: 2026-07-30
status: "completed"
technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "deck.gl", "MapLibre GL JS", "Neon", "NextAuth.js", "PapaParse", "Vercel"]
categories: ["Aviation", "Entertainment"]
featured: false
draft: false
liveUrl: "https://contrails.danglorioso.com"
githubUrl: "https://github.com/danglorioso/contrails"
favicon: "contrails.ico"
priority: 6
---

## Overview

Most flight maps flatten a trip into a line. Contrails keeps the altitude, so you can tilt the map and see each climb, cruise, and descent from the side. Every flight on it is one I've taken.

I had the idea on a flight home to Boston in June 2026, while watching the 3D map on the seat-back screen. I already had tracking data saved from most of my flights, so I opened my laptop and pushed the first version from the air. Most of the work happened over the following month.

## How It Works

1. I export a flight's track from FlightRadar24 as a CSV file and upload it through a private admin page.
2. The server parses it with PapaParse, skips rows without a usable position, and converts altitude from feet to meters.
3. The path is saved to a Neon PostgreSQL database as a list of longitude, latitude, and altitude points, with a matching list of timestamps.
4. In the browser, deck.gl draws each flight as a 3D path over a MapLibre map.

## Design Details

- **Adjustable height:** planes travel much farther than they climb, so at true scale a flight still looks almost flat. Altitude is exaggerated 40 times by default, and a slider changes it.
- **Camera controls:** you can tilt nearly to the horizon, switch between 2D and 3D, or let the view orbit on its own. The orbit slows as you zoom in, because the same turning speed feels much faster up close.
- **Flight details:** select a path to highlight it and fade the others.

NextAuth.js protects the admin page. Everything else is public.
