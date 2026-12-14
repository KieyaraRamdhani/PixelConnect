# Architecture and Product Decisions

This log captures decisions that are visible in the current codebase. Add new entries when a meaningful project decision is made.

## DEC-001 — Use a simple HTML/CSS/JavaScript frontend
**Status:** Accepted  
**Context:** The repository is currently structured as a lightweight static website.  
**Decision:** Keep the current implementation in standard HTML, CSS and JavaScript unless a future requirement justifies introducing a framework.  
**Consequences:** No package manager or build step is currently required for the homepage.

## DEC-002 — Keep homepage CSS in a dedicated stylesheet
**Status:** Accepted  
**Context:** Inline CSS made the homepage harder to maintain.  
**Decision:** Store homepage styles in `css/main.css` and link it from `index.html`.  
**Consequences:** Future homepage styling should be maintained in the stylesheet rather than added as an inline style block.

## DEC-003 — Use a full-screen campus video hero
**Status:** Accepted  
**Context:** The homepage should make a strong first impression and introduce the student-focused purpose.  
**Decision:** Use the local campus video as a full-viewport background with a dark overlay and foreground text.  
**Consequences:** Video performance, mobile data usage and a fallback experience should be reviewed.

## DEC-004 — Provide two homepage calls to action
**Status:** Accepted  
**Decision:** The hero provides Learn More and Sign Up links to `pages/about.html` and `pages/signup.html`, respectively.  
**Consequence:** Those destination pages must be implemented before the links are considered complete.

## Pending decisions
- Backend and database technology.
- Authentication and institutional verification approach.
- Data privacy, moderation and retention rules.
- Final brand colour palette and design tokens.
- Hosting and deployment strategy.
