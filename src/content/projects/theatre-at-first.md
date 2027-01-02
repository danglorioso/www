---
title: "Theatre@FIRST"
description: "An inventory app for Theatre@First, a community theatre in Somerville, MA, to photograph, tag, and search its costumes, props, and furniture. Built on a JumboCode team."
startDate: 2023-09-02
endDate: 2024-05-15
status: "completed"
technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Neon", "Drizzle ORM", "Cloudflare R2", "Clerk", "Tailwind CSS"]
categories: ["Non-profit", "Client Work"]
githubUrl: "https://github.com/JumboCode/Theatre-At-First"
favicon: "theatre.jpg"
priority: 4
---

## Overview

Theatre@First is an all-volunteer community theatre in Somerville, Massachusetts. Over the years it has collected a lot of costumes, props, and furniture. This app is a shared, searchable inventory, so volunteers can see what the theatre already owns.

It was my first JumboCode project, built during the 2023–2024 school year with Liam Strand (project manager), Amitav Nott (tech lead), An Tran (designer), and a team of student developers. JumboCode is a Tufts student group that builds free software for nonprofits.

## What It Does

- **Add items on the spot:** take a photo in the browser, then add a name, description, category, and tags.
- **Find items:** browse the collection as a grid, search it, and filter by category or tag.
- **Keep it current:** edit an item's details, tags, and status as things change.

## How It Works

The app uses Next.js and TypeScript, with a PostgreSQL database on Neon and Drizzle ORM. Photos go straight from the browser to Cloudflare R2: the server hands out an upload link that works for five minutes, so large files never pass through it. Clerk handles sign-in.

## My Contributions

I worked on the item search and its API route with Oliver Bello, the user summary with Brandon Dionisio, and the header and footer with Nehir Ozden.

JumboCode students picked the project back up in fall 2026 and are still improving it.
