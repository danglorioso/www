---
title: "Status Page Monitoring System"
description: "A status page that checks each of my projects every 5 minutes, tracks uptime and outages, and alerts me when something breaks."
startDate: 2025-05-26
endDate: 2026-12-30
status: "completed"
technologies: ["Next.js", "React", "TypeScript", "GitHub Actions", "Cloudflare Workers", "Resend", "ntfy", "Tailwind CSS"]
categories: ["DevOps"]
draft: false
liveUrl: "https://status.danglorioso.com"
githubUrl: "https://github.com/danglorioso/status"
favicon: "status.ico"
priority: 5
---

## Overview

I have a lot of small projects online, and it's easy for one to break without my noticing. This page shows whether each one is up, with its uptime history and past outages, and it alerts me when something fails.

## How It Works

1. Every 5 minutes, a small Cloudflare Worker starts a GitHub Actions workflow. GitHub's own scheduler can run late or skip a run, so it's only the backup.
2. The workflow loads each project and checks that the page contains the text it should, since a broken page can still load successfully. Failures are retried before they count as an outage.
3. Results are saved to a JSON file on a separate Git branch, with 24 hours of checks and 90 days of daily totals.
4. The status page is static and reads that file straight from GitHub, so there's no database or server to maintain.

When something goes down, stays down for a day, or recovers, I get an email through Resend and a push notification through ntfy.

## Beyond Web Pages

Some projects have more than one part, and each is tracked separately. For my [live flight map](/projects/planes), the monitor connects to the receivers' WebSocket feeds and waits for real data. It also avoids pages that would wake a sleeping database, because checking every 5 minutes would keep one running, and billed, around the clock.

## Development

I made the first version in May 2025. It looked nice, but couldn't tell me about problems on its own. In December 2026, I rebuilt it around the independent monitor, with tests for the checker and alerts.
