# Known Issues and Limitations

This file records verified gaps in the current repository. It is not a claim that every item has been reproduced as a runtime defect.

## Open items

| ID | Item | Current status | Priority |
|---|---|---|---|
| PC-001 | About page is an empty placeholder | Open | High |
| PC-002 | Sign-up page is an empty placeholder | Open | High |
| PC-003 | Feed and profile pages are empty placeholders | Open | Medium |
| PC-004 | JavaScript files are empty; no application behaviour is implemented | Open | Medium |
| PC-005 | Learn More and Sign Up links lead to pages that have not yet been built | Open | High |
| PC-006 | No authentication, database, backend or API is configured | Not implemented; product capability gap | High |
| PC-007 | Homepage video is a large local asset; loading/performance should be checked on mobile and slower connections | Needs testing | Medium |

## Verification notes
- The homepage references `assets/video/campusvideo1.mp4` and `assets/logos/pixelconnectlogo.png`; both assets exist in the repository.
- The homepage stylesheet is `css/main.css`.
- No automated test suite or build pipeline is currently documented.

## Reporting a new issue
Include the page, browser/device, steps to reproduce, expected result, actual result and (if relevant) a screenshot or console error. Mark an issue resolved only after testing the fix.

## Current implementation status
The earlier placeholder-page issues are no longer an accurate description of the repository: About, Feed, Profile and Sign Up pages now contain frontend content, and Privacy/Terms draft pages have been added.

| ID | Item | Current status |
|---|---|---|
| PC-008 | Waitlist page has no connected submission endpoint or storage | Open / integration required |
| PC-009 | Feed and Profile previews are illustrative, not live features | Planned |
| PC-010 | Authentication, persistent profiles, posting and conversations are not implemented | Planned |
| PC-011 | Privacy and Terms pages are drafts requiring review | Review required |
| PC-012 | Responsive layout, keyboard navigation, scroll-state navigation and reduced-motion behaviour need manual browser testing | Needs testing |

Do not claim the waitlist collects email addresses or that the student community is operational until the relevant services exist and have been tested.
