---
title: "Somerville Museum"
description: "A web app for the Somerville Museum to catalog its historical clothing collection and track who has borrowed each piece. Built on a JumboCode team of 10 developers."
startDate: 2024-09-02
endDate: 2025-05-15
status: "completed"
technologies: ["Next.js", "React", "JavaScript", "PostgreSQL", "Neon", "Cloudflare R2", "Clerk", "Mailjet", "D3.js", "CSS"]
categories: ["Non-profit", "Client Work"]
githubUrl: "https://github.com/JumboCode/Somerville-Museum"
favicon: "museum.jpg"
priority: 4
---

## Overview

The Somerville Museum in Somerville, Massachusetts, has a collection of historical clothing that it also lends out. This app gives staff one place to catalog each piece, find it again, and keep track of who has borrowed it.

I was one of 10 developers on the JumboCode team that built it during the 2024–2025 school year, led by Holden Kittelberger (project manager), Zack White (tech lead), and Hannah Jiang (designer). JumboCode is a Tufts student group that builds free software for nonprofits.

## What It Does

- **Inventory:** items have photos, tags, and details such as garment type, time period, size, and condition, and staff can search and filter by them.
- **Borrowing:** staff check items out and back in, see each borrower's history, and search borrowers by name, email, or phone.
- **Email reminders:** a daily job marks late items as overdue and sends reminders as due dates approach.
- **Dashboard and export:** charts summarize the collection, and the data exports to Excel.
- **Accounts:** new users need approval before they can see anything.

## My Contributions

- Much of the page for adding an item, along with work on editing, item details, and the inventory list.
- Image storage with Shayne Sidman: uploading, loading, and deleting photos in Cloudflare R2.
- Early API routes for adding items and for filtering by status and tags.
- Parts of the borrowing and return screens, and the borrower table.

## Tech Stack

The app is written in JavaScript with Next.js and styled with plain CSS. Data is stored in PostgreSQL on Neon and queried with hand-written SQL. Photos are in Cloudflare R2, Clerk handles accounts, and Mailjet sends the emails.
