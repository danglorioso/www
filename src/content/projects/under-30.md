---
title: "Under 30 VSCode Extension"
description: "A Visual Studio Code extension that counts the lines you select and warns you when a function gets too long. Installed about 1,000 times."
# Under 30 is a Visual Studio Code extension that helps developers maintain clean, readable code by displaying real-time line selection counts in the status bar and automatically detecting functions that exceed customizable length limits. The extension identifies formatting errors like unmatched braces and provides instant feedback to ensure your code adheres to professional coding standards.
startDate: 2024-05-13
endDate: 2026-12-30
status: "completed"
technologies: ["TypeScript", "VS Code Extension API", "Node.js"]
categories: ["Developer Tools"]
featured: true
draft: false
githubUrl: "https://github.com/danglorioso/under-30"
liveUrl: "https://danglorioso.com/under-30"
favicon: "under-30.png"
priority: 9
---

## Overview

The Tufts Computer Science department asks students to keep functions to 30 lines or fewer. I got tired of counting by hand before every submission, so in spring 2024 I built a VS Code extension to do it. It has since been installed about 1,000 times.

## Features

- **Line counts as you select:** highlight some code and the status bar shows how many lines it is. A command does the same for text selected in the terminal.
- **Warnings as you type:** functions over the limit are underlined in the editor and listed in the Problems panel.
- **Your own rules:** change the limit for every language or just one, and choose whether blank lines, comments, and docstrings count.

## How It Works

The first version tracked curly braces with a stack. That worked for C and C++ homework, but not for languages without braces, and it could mistake other blocks for functions.

Version 1.2, released in December 2026, asks VS Code for the same language information that powers its Outline view. That adds support for languages like Python. If no language extension is installed, a built-in detector takes over for common languages. It blanks out strings and comments first, so a stray brace inside one can't throw off the count.

The detection code doesn't depend on VS Code, so its tests run in plain Node.js.
