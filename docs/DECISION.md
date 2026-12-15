# Architecture and Product Decisions

This log records decisions reflected in the current repository.

## DEC-001 — Use a lightweight HTML/CSS/JavaScript frontend
**Status:** Accepted  
Keep the prototype in standard HTML, CSS and vanilla JavaScript until a requirement justifies a framework. No build step is currently required.

## DEC-002 — Maintain shared styles in a stylesheet
**Status:** Accepted  
Use `css/main.css` for the shared visual system and page-specific styling.

## DEC-003 — Use campus video and photography
**Status:** Accepted  
Use local campus and student-life media to establish the project's campus identity. Review media rights and loading performance before public release.

## DEC-004 — Keep a consistent brand palette
**Status:** Accepted  
Use cream `#F4EDE0`, navy `#14213D` and coral `#FF6B5B).

## DEC-005 — Shared responsive navigation
**Status:** Accepted  
Use the same navigation system across the public pages, including a mobile menu and scroll-responsive styling.

## DEC-006 — Registration is a local prototype only
**Status:** Accepted  
The registration form validates profile fields and saves a demo profile in browser local storage. It does not save the password or create a secure account. Do not describe it as production authentication.

## DEC-007 — Profile and dashboard read local demo state
**Status:** Accepted  
The Profile page reads the locally saved demo profile. The Dashboard uses browser-side timer and checklist behaviour; checklist state is saved locally.

## DEC-008 — Feed content remains illustrative
**Status:** Accepted  
Feed sample posts and topic categories demonstrate a proposed experience. Posting, comments and conversations are not connected to a backend.

## DEC-009 — Privacy and Terms remain drafts
**Status:** Accepted  
Review policy content and implement appropriate data practices before collecting real student information.

## Pending decisions
- Backend and database technology.
- Authentication and institutional verification approach.
- Moderation, reporting, retention and account deletion.
- Hosting, deployment and monitoring.
- Accessibility and performance acceptance criteria.
