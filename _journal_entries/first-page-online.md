---
title: "Getting a first page online"
summary: "How a single HTML file became a public site, and how to tell when a change is live."
tags:
  - "GitHub Pages"
  - "HTML"
---

## Start with a placeholder

I started with a single `index.html` file in the repository root. It contained a title and a short welcome message, which gave me a specific page to look for after turning on publishing.

## Connect the repository to Pages

The site publishes from the root of the `main` branch. This repository uses a project site URL, so the public address includes `/James-c-e/`. Relative links such as `./journal/first-page-online.html` stay inside that path.

## Check the deployed page

After committing a change, I can check the Pages run in the repository’s Actions tab, then open the public URL to confirm the new content is visible. The deployment step can take a little while after the commit appears on GitHub.
