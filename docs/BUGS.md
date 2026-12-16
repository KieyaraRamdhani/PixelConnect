# Known Issues and Limitations

I use this file to keep track of what the current prototype cannot do yet and what still needs proper testing. I do not mark something as fixed just because the code has been changed; it needs to be checked in the browser as well.

## Current limitations

| ID | Issue or limitation | Status | Priority |
|---|---|---|---|
| PC-001 | Registration is a browser demo, not secure account authentication | Not implemented | High |
| PC-002 | Profile information does not sync across browsers or devices | Not implemented | High |
| PC-003 | There is no backend, database or API | Not implemented | High |
| PC-004 | Feed posts, comments and reactions are stored locally and are not shared with other visitors | Prototype limitation | High |
| PC-005 | Student email addresses are not verified and institutional eligibility is not checked | Not implemented | High |
| PC-006 | Privacy and Terms pages are drafts | Review required | High |
| PC-007 | Campus video files may affect loading on mobile or slower connections | Needs testing | Medium |
| PC-008 | Responsive layouts, keyboard navigation, focus states and reduced-motion behaviour need manual checks | Needs testing | Medium |
| PC-009 | Permission to publish all campus images and videos must be confirmed | Needs confirmation | High |

## What currently works in the browser

- Shared navigation and mobile menu.
- Sign-up form validation, password confirmation and live profile preview.
- Local demo profile creation without saving the password.
- Profile page reading locally saved profile details.
- Dashboard focus timer and locally saved checklist.
- Feed post creation, search, topic filtering and For you/Latest sorting.
- Feed reactions, comments and deletion of posts created by the current local demo profile.
- Local storage persistence for the demo feed and profile.

## Security and privacy notes

The registration form does not store the password. It does store profile fields in browser local storage, which is not secure storage and can be accessed by someone using the same browser profile. The feed also stores posts and comments locally. Visitors should not enter sensitive information into the prototype.

## Testing still required

There is no automated test suite or CI pipeline configured yet. I still need to test the site in current browsers and at desktop, tablet and mobile widths. Keyboard access, screen-reader behaviour, contrast, media loading and performance also need review.

## Reporting an issue

When I record a new issue, I include:
1. The page where it happens.
2. Browser and device.
3. Steps to reproduce it.
4. What I expected to happen.
5. What actually happened.
6. A screenshot or console error, if available.

I only mark an issue as resolved after checking the change.
