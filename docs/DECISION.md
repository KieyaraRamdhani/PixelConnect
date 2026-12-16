# Project Decisions

I use this file to record the choices that shape Pixel Connect and why I made them.

## DEC-001 — Start with HTML, CSS and vanilla JavaScript
**Status:** Accepted

I chose a lightweight frontend so I could build and understand the core experience without adding a framework or build process too early.

## DEC-002 — Keep shared styling in CSS
**Status:** Accepted

I keep the shared visual system and page-specific styling in the `css/` directory. This makes it easier to maintain a consistent look across pages.

## DEC-003 — Use campus photography and video
**Status:** Accepted

I use campus and student-life visuals to connect the project to its intended audience. I still need to confirm usage permissions and check loading performance before public release.

## DEC-004 — Keep a recognisable brand palette
**Status:** Accepted

I use cream `#F4EDE0`, navy `#14213D` and coral `#FF6B5B` as the main Pixel Connect colours.

## DEC-005 — Reuse the shared navigation
**Status:** Accepted

I use a consistent navigation system across the main pages, with a mobile menu and scroll-responsive styling. Page-specific adjustments are fine where they improve usability.

## DEC-006 — Keep registration as a local demo
**Status:** Accepted

The form validates profile information and saves demo profile fields in local storage. It does not save passwords or create real accounts. A proper authentication service is needed before registration can be treated as production functionality.

## DEC-007 — Use local browser behaviour for the profile and study space
**Status:** Accepted

The Profile page reads locally saved demo information. The Dashboard provides a browser-based focus timer and a checklist whose state is saved locally.

## DEC-008 — Make the Feed interactive but keep it local
**Status:** Accepted

I added local post creation, sorting, topic filters, search, reactions, comments and deletion for posts created by the current local demo profile. The data stays in the visitor's browser and is not shared with other users.

## DEC-009 — Keep policy pages as drafts
**Status:** Accepted

The Privacy and Terms pages need proper review before real student information is collected.

## Decisions still open
- Backend and database technology.
- Authentication and institutional verification.
- Moderation, reporting and abuse prevention.
- Data retention, privacy controls and account deletion.
- Hosting, monitoring and deployment approach.
- Accessibility and performance acceptance criteria.
