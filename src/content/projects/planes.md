---
title: "ADS-B Live Flight Map"
description: "A live map of the aircraft flying near my own Raspberry Pi receivers, which decode ADS-B radio signals and stream them to the browser over WebSocket."
startDate: 2026-03-14
endDate: 2026-04-14
status: "completed"
technologies: ["Raspberry Pi", "Software Defined Radio (SDR)", "ADS-B / Mode S", "Node.js (Express)", "WebSocket", "Cloudflare Tunnel", "JavaScript", "Leaflet"]
categories: ["Aviation"]
featured: false
draft: false
liveUrl: "https://planes.danglorioso.com"
githubUrl: "https://github.com/danglorioso/adsb-map"
favicon: "planes.ico"
priority: 7
---

## Overview

Aircraft constantly broadcast their position, altitude, speed, and callsign over open radio, using a system called ADS-B. This project picks up those signals with my own antennas and shows the planes on a live map. No flight tracking service sits in between.

## Architecture

1. **Receive:** an antenna picks up the signals at 1090 MHz, and dump1090 on a Raspberry Pi decodes them into a JSON file.
2. **Serve:** a Node.js server on the Pi reads that file every 3 seconds and sends the planes out over WebSocket.
3. **Connect:** a Cloudflare Tunnel carries the feed from the Pi to the internet.
4. **Draw:** the browser shows each plane on a Leaflet map, pointed in the direction it's flying.

Each receiver runs the same setup at its own address. The map connects to all of them at once, and is currently set up for two.

## Engineering Decisions

- **Reading a file instead of calling an API:** the Pi runs FlightRadar24's operating system, where the decoder's own web server wasn't reachable. Reading its output file directly is simpler anyway.
- **Cloudflare Tunnel instead of port forwarding:** the Pi makes an outbound connection, so no ports are open on the home network and it doesn't need a fixed IP address.
- **Merging receivers:** two antennas often hear the same plane at slightly different times, which at first made planes jump back and forth. The map now works out when each position was actually received and keeps the newest one.
- **Removing old planes:** a plane disappears only after no receiver has heard it for 30 seconds. Clearing planes on every update would make them flicker whenever just one antenna could see them.
- **No framework:** the map is a single page of plain JavaScript. With no routing or forms, a framework would only add weight.

Both the server and the tunnel run as systemd services, so they restart on their own after a crash or reboot. The [README](https://github.com/danglorioso/adsb-map#readme) covers the full setup if you'd like to build one.
