# Project Mental Model

## What Pixel Connect is
Think of Pixel Connect as a digital campus community concept: a place where students could introduce themselves, discover common interests and connect around academic life.

## Three layers
1. **Experience:** homepage, information pages, registration, profile, feed and dashboard layouts.
2. **Browser behaviour:** navigation, registration validation, local profile rendering, timer and checklist.
3. **Data and services:** secure accounts, shared profiles, posts and conversations would require backend services that are not currently present.

## Current state
The experience layer is implemented as a static website. Some interactions work in the browser: registration creates a local demo profile, the profile page reads it, and the dashboard provides a focus timer and saved checklist. The feed is illustrative rather than a live social feature.

## Core principles
- Keep the experience clear and student-focused.
- Distinguish local demos from production functionality.
- Protect student information before adding real accounts.
- Keep files organised by responsibility.
- Prefer accessible, responsive interfaces.
- Document important decisions and limitations.
