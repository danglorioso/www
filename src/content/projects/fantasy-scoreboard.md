---
title: "Fantasy Scoreboard"
description: "An Apple TV app that floats fantasy football scores over the game you're watching."
startDate: 2026-11-13
status: "in-progress"
technologies: ["Swift", "SwiftUI", "tvOS", "AVKit", "Picture in Picture"]
categories: ["Personal"]
draft: false
favicon: "fantasy.svg"
priority: 8
---

## Overview

On a busy Sunday, your fantasy matchup changes while you're watching a different game. Fantasy Scoreboard is an Apple TV app that keeps a small scoreboard floating over whatever's on. When a starter in your ESPN league scores, it shows the player, the play, and the points, then the updated matchup and each team's chance to win.

## How It Works

1. The Apple TV checks ESPN every 10 seconds, with no server of mine in between.
2. Each check is compared with the last one, player by player, for every starter in the league.
3. The change in a player's stats tells the app what happened, such as an 18-yard touchdown or an interception.
4. Alerts line up and play in order. Between them, the scoreboard shows every matchup side by side.

## Engineering Highlights

- **Floating over other apps:** tvOS allows only Picture in Picture video to do this. The app draws its scoreboard in SwiftUI and plays the result as video.
- **Smooth alerts:** drawing each animation live looked choppy, so alerts are rendered ahead of time.
- **Lead changes:** these follow ESPN's win probability rather than the score, so an alert means the favorite really changed. An optional air horn marks the moment.
- **Staying in sync:** streams run behind live TV, so alerts can be delayed to avoid spoiling a play.

## Development

I started it in November 2026, partway through the football season. In December I added versions for Samsung and Android TVs. Each works a little differently, because every TV platform has its own rules about drawing over other apps.
