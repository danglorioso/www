---
title: "Dan's Pictures Photography Portfolio"
description: "A gallery of my photography, organized by subject and camera, with the settings behind each shot."
startDate: 2024-07-13
status: "in-progress"
technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Tailwind CSS", "Vercel"]
categories: ["Photography"]
liveUrl: "https://pics.danglorioso.com"
favicon: "pics.ico"
priority: 2
---

## Overview

This is a gallery of photos I've taken, organized by subject and camera. Each photo is shown with the settings behind it, such as the lens, aperture, shutter speed, and ISO.

## How It's Built

The site is based on [EXIF Photo Blog](https://github.com/sambecker/exif-photo-blog), an open source template by Sam Becker. It reads the camera settings stored in each photo on upload, so I don't have to type them in. It's built with Next.js and TypeScript and keeps photo details in a PostgreSQL database.

I set it up in July 2024, then reworked the typography, the layout of the photo pages, and how dates and locations appear.
