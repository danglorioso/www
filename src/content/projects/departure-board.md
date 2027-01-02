---
title: "Real-Time Departure Board"
description: "An airport departure board for the browser, with a glowing LED look. It shows sample flights for now, with live data planned."
startDate: 2025-01-02
status: "in-progress"
technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
categories: ["Aviation"]
featured: false
draft: false
liveUrl: "https://board.danglorioso.com"
githubUrl: "https://github.com/danglorioso/departure-board"
favicon: "board.ico"
priority: 2
---

## Overview

This is an airport departure board for the browser, modeled on the glowing displays at the gate. You can switch between five airports and see each flight's time, destination, gate, and status.

## Where It Stands

The display is finished, but the flights are samples. The next step is connecting it to live departure data, which is why the loading and refresh steps are already in place.

## How It's Built

It's a small Next.js app written in TypeScript. I started it in January 2025. That May I tried a split-flap version, where letters flipped into place using Framer Motion, and in December I settled on the current LED look.
