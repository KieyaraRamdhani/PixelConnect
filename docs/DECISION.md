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

## DEC-005 — Adopt the cream, navy and coral palette
**Status:** Accepted  
**Decision:** Use cream `#F4EDE0` as the main canvas, navy `#14213D` as the structural colour and coral `#FF6B5B` as the accent.  
**Consequences:** Maintain readable contrast across text, buttons and surfaces.

## DEC-006 — Use scroll-responsive navigation
**Status:** Accepted  
**Decision:** The navigation is light near the top of the page and switches to navy with cream links and a cream Sign Up action after scrolling. The active Home link remains transparent rather than receiving a filled navy background.  
**Consequences:** The state is controlled by `js/app.js` and styled in `css/main.css`; mobile behaviour must remain usable.

## DEC-007 — Identify product previews as concepts
**Status:** Accepted  
**Decision:** Feed and Profile previews and the proposed student journey must be labelled or described as upcoming concepts.  
**Consequences:** Public copy must not imply that accounts, posting or conversations are currently live.

## DEC-008 — Do not imply waitlist collection is active
**Status:** Accepted  
**Decision:** The waitlist interface must not be represented as collecting information until a real endpoint and appropriate privacy process are configured.  
**Consequences:** The current waitlist experience is a frontend preview only.
