# Project Mental Model

## What PixelConnect is
Think of PixelConnect as a digital campus community: a focused online space intended to help students connect around academic life within an educational institution.

## Three layers to keep in mind
1. **Experience:** the pages and controls a student sees.
2. **Behaviour:** the JavaScript that makes forms, navigation and interactions work.
3. **Data and services:** the systems that would securely store accounts, profiles and posts.

At present, only a small part of the experience layer exists: the static homepage hero. The JavaScript and data/service layers are not implemented.

## Core principles
- Keep the experience clear and student-focused.
- Distinguish working features from planned features.
- Protect student information if personal data is introduced.
- Keep files organised by responsibility.
- Prefer accessible, responsive interfaces.
- Document significant technical decisions before adding complexity.

## Current project state
The public website has grown beyond the initial single-hero page. It includes shared responsive navigation, a video hero, project introduction, community messaging, illustrative Feed/Profile previews, Coming Soon feature cards, a proposed three-step journey and supporting information pages.

The visual system uses cream `#F4EDE0`, navy `#14213D` and coral `#FF6B5B`. Navigation switches from cream near the top to navy after scrolling; the active Home link is intentionally transparent. The How It Works section remains cream with navy text and coral details.

Keep the distinction clear: page layout and client-side presentation behaviour exist, but the student platform's accounts, persistent profiles, feed posts, conversations and waitlist storage do not.
