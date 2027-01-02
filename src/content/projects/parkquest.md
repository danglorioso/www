---
title: "ParkQuest - National Park Tracker"
description: "An iPhone, iPad, and web app for tracking your visits to the U.S. National Parks, with passport stamps, badges, trip planning, and a social feed. Available on the App Store."
startDate: 2025-12-27
status: "in-progress"
technologies: ["React Native", "Expo", "TypeScript", "Swift", "Next.js", "PostgreSQL", "Neon", "Drizzle ORM", "Clerk", "Cloudflare R2", "Resend", "Xcode Cloud", "Vercel"]
categories: ["Travel", "Mobile Development", "Social"]
featured: true
draft: false
liveUrl: "https://parkquest.me"
githubUrl: "https://github.com/danglorioso/parkquest"
favicon: "parkquest.ico"
priority: 9
---

## Overview

I first got to know the national parks on summer vacations with my family, and I fell in love with how different each one is and the natural beauty they protect. When I graduated from college, two high school friends and I celebrated with a two-week camping road trip to all nine national parks in California.

While getting ready for that trip, I wanted to hear from people who had already been about what not to miss, what wasn't worth the time, and how bad the crowds get. I also wanted a place to keep track of the parks I've visited, and I know a lot of people have a bucket list goal of seeing every one. ParkQuest is my attempt to put all of that in one app, where you can log your visits, learn from other people's, and plan your next trip. Each park you log adds its stamp to your passport, and you can add past trips too.

I started it as a website in December 2025, began the iPhone app the following May, and released it on the App Store that July. I redesigned the whole thing in December 2026.

## How It's Built

The code is a pnpm monorepo with three parts:

- **Web app and API:** a Next.js app on Vercel. Its API routes are also the backend for the iPhone app.
- **Mobile app:** React Native with Expo, for iPhone and iPad.
- **Shared package:** TypeScript types and rules, such as badge rarity, username checks, and park names, used by both apps so they can't drift apart.

Data lives in a Neon PostgreSQL database, accessed through Drizzle ORM. Clerk handles accounts, Cloudflare R2 stores photos, and Resend sends email.

## Engineering Design Decisions

- **Logging a visit with no signal:** cell coverage in the California parks was terrible, and we often went days without a connection, so I knew the app had to work in remote places. It saves visits on the phone and sends them once it's back online. Each one carries its own ID, so a retry after a dropped connection doesn't create a duplicate post.
- **When JavaScript wasn't enough:** I wrote small Swift modules for things React Native didn't cover, including Home Screen shortcuts, sharing to Instagram Stories, and smooth looping animations.
- **Running it like a product:** I built an admin dashboard for users, content, badges, and App Store downloads, plus a health check that runs every 10 minutes and emails me when something breaks.
- **Releases:** Xcode Cloud builds the app for TestFlight and the App Store, and Vercel deploys the website and API.
