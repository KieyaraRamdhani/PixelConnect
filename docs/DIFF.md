# Change Log

This document summarises notable project changes. It is a human-maintained overview, not a replacement for Git commit history.

## Homepage foundation
- Replaced the basic homepage content with a full-screen campus-video hero.
- Added a dark gradient overlay to improve foreground text legibility.
- Added responsive heading and paragraph sizing.
- Kept the hero content centred over the video.

## Homepage calls to action
- Added a Learn More link to `pages/about.html`.
- Added a Sign Up link to `pages/signup.html`.
- Added button styling, hover states and visible keyboard focus styling.

## Stylesheet organisation
- Moved homepage CSS out of `index.html` into `css/main.css`.
- Linked the external stylesheet from the document head.

## Documentation
- Expanded the README with project purpose, current implementation, structure and setup notes.
- Added project architecture, limitations, constraints, decisions, dependencies, flow, roadmap and maintenance documentation.

For exact file-level changes and timestamps, use the repository's Git commit history.

## Current website updates
- Added shared responsive navigation and a mobile menu.
- Added a scroll-responsive navigation state: cream near the top, navy with cream links and a cream Sign Up action after scrolling.
- Established the brand palette: cream `#F4EDE0`, navy `#14213D` and coral `#FF6B5B`.
- Increased typography sizes and adjusted line spacing for readability.
- Added illustrative Academic Feed and Student Profile previews, marked Coming Soon.
- Added the proposed three-step journey: Sign up → Build your profile → Join conversations.
- Refined the How It Works section spacing and responsive layout. It uses a cream background, navy text and coral accents.
- Added reduced-motion handling, scroll reveal effects and Privacy/Terms draft pages.

## Current product limitations
The website is a static frontend. The Feed and Profile are illustrative mockups; student accounts, authentication, persistent profiles, posts, conversations and waitlist storage are not implemented. The waitlist page does not transmit or store email addresses. Privacy and Terms drafts require review before collecting personal information.
