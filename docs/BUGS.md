# Known Issues and Limitations

This file distinguishes verified implementation gaps from items that still need browser testing.

## Current limitations
| ID | Item | Status | Priority |
|---|---|---|---|
| PC-001 | Registration is browser-only and not secure account authentication | Product capability gap | High |
| PC-002 | Profile data does not sync between browsers or devices | Not implemented | High |
| PC-003 | No backend, database or API is connected | Not implemented | High |
| PC-004 | Feed content is illustrative; posting, comments and messaging are not connected | Not implemented | High |
| PC-005 | No institutional email verification or student eligibility checks | Not implemented | High |
| PC-006 | Privacy and Terms pages are drafts | Review required before real data collection | High |
| PC-007 | Campus video files are large and need performance checks on mobile/slow connections | Needs testing | Medium |
| PC-008 | Responsive layout, keyboard navigation, focus states and reduced-motion behaviour need manual testing | Needs testing | Medium |
| PC-009 | Campus media usage permissions should be confirmed before public release | Verify rights/permissions | High |

## Implemented browser-side behaviour
- Shared responsive navigation and scroll-state styling.
- Sign-up form validation, password confirmation, live profile preview and local demo profile creation.
- Profile page reads the local profile record.
- Dashboard timer and checklist; checklist state is saved in local storage.
- Feed category labels and illustrative sample content.

## Security and data notes
The registration form does not store the password. Profile fields are stored in browser local storage and can be viewed or changed by anyone with access to that browser profile. This is not suitable for sensitive or production student information. Do not use a reused password in the demo.

## Verification notes
No automated test suite or build pipeline is currently configured. Manually test all pages and interactions in desktop and mobile browsers before release.

## Reporting a new issue
Include the page, browser/device, steps to reproduce, expected result, actual result and (if relevant) a screenshot or console error. Mark an issue resolved only after testing the fix.
