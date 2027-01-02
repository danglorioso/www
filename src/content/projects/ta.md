---
title: "TA Grading Assignment"
description: "A simple tool that divides student submissions fairly among course assistants for grading."
startDate: 2025-09-19
status: "completed"
categories: ["Education"]
featured: false
technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"]
liveUrl: "https://ta.danglorioso.com"
githubUrl: "https://github.com/danglorioso/ta-grading"
favicon: "ta.ico"
priority: 5
---

## Overview

I'm a course assistant for Algorithms at Tufts, where each assignment brings in a large stack of submissions to divide among the graders. Enter the number of submissions and the graders' names, and this tool gives everyone a range to grade, ready to copy and send.

## How It Works

Everyone gets an equal share. If the total doesn't divide evenly, the extra submissions go to graders picked at random, so nobody has more than one extra and it isn't always the same people. The order of graders is shuffled too, using a Fisher–Yates shuffle, so no one always gets the same part of the pile.

It all runs in the browser, so names are never sent to a server.

## Development

I built it in September 2025, during my first month on the course staff, and have made small improvements since. The latest copies the finished list as text.
