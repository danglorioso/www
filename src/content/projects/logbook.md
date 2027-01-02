---
title: "Logbook - Flight Tracking Network for Simulation Pilots"
description: "A logbook for flight simulator pilots to record flights, see them on a map, track their stats, and share them with other pilots."
startDate: 2025-12-21
status: "in-progress"
technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Neon", "Clerk", "Mapbox", "Zod", "Tailwind CSS"]
categories: ["Aviation", "Social"]
featured: false
draft: false
liveUrl: "https://logbook.danglorioso.com"
githubUrl: "https://github.com/danglorioso/logbook"
favicon: "logbook.ico"
priority: 6
---

## Overview

Flight simulator pilots often log their flights the way real pilots do. Logbook gives them a place to do that, see their totals add up, and share flights with other people who fly the same way.

It's a complete rebuild of a logbook I started in May 2025. I wrote most of this version in a few days that December.

## What It Does

- **Detailed flight logs:** each entry follows the flight in four parts: general, takeoff, landing, and post-flight. You can record everything from the route and runways to V-speeds, flaps, and how smooth the landing was.
- **Statistics:** total flights, hours, and miles on your dashboard.
- **Maps:** every flight card shows the trip from departure to arrival.
- **Community:** make a flight public to share it, or browse other pilots' flights and profiles. Flights can also stay private.

## Tech Stack

Logbook is a Next.js app written in TypeScript. Flights are stored in PostgreSQL on Neon and queried with plain SQL. Forms use React Hook Form with Zod for validation, and Mapbox draws the maps. Clerk handles accounts with one-time email codes, so there's no password to remember.

## What's Next

Maps draw a straight line between two airports and know only a built-in list of airport locations. I'd like to cover more airports and plot the actual route.
