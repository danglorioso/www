---
title: "Track Record Upload System"
description: "A web app that turns track meet results into a clean, standardized CSV, matching school and event names and flagging anything that needs a second look."
startDate: 2025-01-02
endDate: 2025-05-25
status: "in-progress"
technologies: ["Python", "FastAPI", "RapidFuzz", "Next.js", "React", "TypeScript", "Tailwind CSS", "Render", "Vercel"]
categories: ["Data Processing"]
draft: false
liveUrl: "https://track.danglorioso.com"
githubUrl: "https://github.com/danglorioso/track-records-upload"
favicon: "track.ico"
priority: 4
---

## Overview

High school track meets publish results as plain text, and hardly any two are laid out the same way. Column orders change, schools are abbreviated differently, and events go by several names. This tool turns a results file into a clean CSV that's ready to load into a records database. It was inspired by Jonathan McGurrin.

## How It Works

1. Enter the meet's details, such as its name, date, location, and season, and upload the results file.
2. The parser reads the file line by line. It works out the column order from each event's header row, then pulls out the place, name, grade, school, mark, heat, and wind.
3. Event and school names are matched to standard lists that include more than 300 schools. Fuzzy matching with RapidFuzz handles abbreviations and small differences.
4. The finished CSV downloads in the browser.

Any row the parser isn't sure about is marked for review, so a person can check those few lines instead of the whole file.

## Architecture

The front end is a Next.js app on Vercel. The parser is a separate [Python API](https://github.com/danglorioso/track-api) built with FastAPI and hosted on Render. Render puts the free service to sleep when it isn't being used, so the site shows the API's status and lets you wake it up.

## Development

I built the interface in January 2025, then the parser and API that May.
