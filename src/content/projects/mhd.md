---
title: "Massachusetts History Day"
description: "A dashboard for the Massachusetts Historical Society that charts and maps student participation in Massachusetts History Day. I was project manager for the JumboCode team that built it."
startDate: 2025-09-05
endDate: 2026-06-01
status: "completed"
technologies: ["Next.js", "React", "TypeScript", "D3.js", "MapLibre", "PostgreSQL", "Neon", "Drizzle ORM", "Better Auth", "Resend", "Tailwind CSS", "Vercel"]
categories: ["Non-profit", "Client Work"]
liveUrl: "https://masshistday.vercel.app"
githubUrl: "https://github.com/JumboCode/MHD"
draft: false
favicon: "mhd.png"
priority: 8
---

## Overview

Every year, students across Massachusetts research and present projects for Massachusetts History Day, a program of the Massachusetts Historical Society. This dashboard shows the people who run it who is taking part, where they are, and how that changes over time.

I was the project manager for the JumboCode team that built it during the 2025–2026 school year. JumboCode is a Tufts student group that builds free software for nonprofits. Shayne Sidman was the technical lead and Tika Capon was the designer.

## What It Does

- **Charts:** line, bar, and pie charts built with D3, with filters and grouping.
- **Map:** a MapLibre map of Massachusetts with schools, regions, and a heatmap of students, projects, or teachers.
- **School profiles:** each school's history, trends, and projects in one place.
- **Spreadsheet uploads:** staff upload the year's data and review it before it's saved.
- **Exports:** charts and maps download as PDFs for reports.

## Matching Schools Across Years

The same school is often typed differently from one year to the next. If each spelling became a new school, the trends would be meaningless. On upload, the app compares names loosely, ignoring punctuation and filler words, and also checks the town. When it isn't sure, it asks, then remembers the answer. Staff can also merge or rename schools later without losing their history.

## My Role

Besides managing the project, I contributed across the codebase, including the upload flow, school pages, charts, and sign-in, as well as the handoff documents.

## Built to Hand Over

The app is designed for the society to run on its own. It comes with a full user manual and a deployment guide that needs only a web browser. Administrators sign in with a one-time email code, so there are no passwords to manage.
