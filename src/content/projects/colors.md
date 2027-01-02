---
title: "Colors - Tailwind CSS Color Palette Matcher"
description: "A tool that finds the closest Tailwind CSS colors to any color you enter, based on how different they look rather than how different their codes are. Supports HEX, RGB, HSL, LAB, and more."
startDate: 2026-01-08
status: "completed"
technologies: ["Svelte", "SvelteKit", "TypeScript", "Tailwind CSS", "Culori", "Vite"]
categories: ["Developer Tools"]
liveUrl: "https://colors.danglorioso.com"
githubUrl: "https://github.com/danglorioso/colors"
draft: false
favicon: "colors.png"
priority: 1
---

## Overview

Designs rarely arrive in Tailwind's exact palette. Paste in a color and this tool shows the five closest Tailwind colors, ready to copy by name. It accepts any format CSS does, including hex, RGB, HSL, LAB, OKLCH, and named colors.

## How Matching Works

The obvious approach is to compare red, green, and blue values, but equal distances in RGB don't look equal. Two bright greens can be far apart by the numbers and nearly impossible to tell apart, while a charcoal and a forest green the same distance apart are clearly different.

Instead, the tool measures distance in OKLab, a color space designed around human vision. The site includes an explainer that compares the two methods on whatever color you enter.

One detail took some care: about a third of Tailwind's colors are more vivid than standard hex codes can express. Hex versions of those colors are clipped, so an input in the standard range is compared against the clipped versions. Without that, the hex code for a Tailwind color might not match itself.

## Development

I built the first version over a few days in January 2026. I switched to the perceptual distance formula in March and redesigned the page in December, so the color you enter now fills the screen. Everything runs in the browser, with Culori handling color conversion.
