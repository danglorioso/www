---
title: "Header Hero VSCode Extension"
description: "A Visual Studio Code extension that adds a documentation header to one file or a whole folder, with 12 built-in templates and support for your own. Installed more than 140 times."
startDate: 2024-06-15
endDate: 2024-07-29
status: "completed"
technologies: ["TypeScript", "VS Code Extension API", "Node.js"]
categories: ["Developer Tools"]
githubUrl: "https://github.com/danglorioso/header-hero"
liveUrl: "https://marketplace.visualstudio.com/items?itemName=danglorioso.header-hero"
favicon: "header-hero.png"
priority: 6
---

## Overview

Many classes and teams want a comment block at the top of every file with the filename, author, date, and a summary. Header Hero adds one with a single command, either to the open file or to every file in its folder.

I built it in the summer of 2024, right after [Under 30](/projects/under-30), and published it on the VS Code Marketplace that July.

## Features

- **Ready-made templates:** 12 built-in headers for assignments, academic projects, open source work, scripts, tests, and more.
- **Custom templates:** write your own in the extension's settings.
- **Filled in for you:** the built-in templates add the filename and date automatically.
- **Safe on whole folders:** it skips hidden files, binary files, and files that already start with a header comment.

## How It Works

The extension is written in TypeScript on the VS Code Extension API. For a folder, it reads each file's first line to look for an existing header, then inserts the template through the editor itself, so every change can be undone.

I later built a [companion site](https://headers.danglorioso.com) that collects header templates to browse.
