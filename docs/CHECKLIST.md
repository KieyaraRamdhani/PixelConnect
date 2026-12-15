# Project Checklist

Checked items are implemented in the repository. Items marked **blocked** need an external service, decision, permission or professional review; items marked **verify** require real-device or browser testing before they can be called complete.

## Website and visual experience
- [x] Homepage with campus video hero and clear calls to action.
- [x] Shared navigation and mobile menu across the main public pages.
- [x] Scroll-responsive navigation styling and reading progress indicator.
- [x] Pixel Connect cream #F4EDE0, navy #14213D and coral #FF6B5B palette.
- [x] Home, About, Feed, Profile, Sign Up and Dashboard pages.
- [x] Campus photography and video assets used across the website.
- [x] Campus photo-wall/carousel with previous/next controls.
- [x] Responsive layout rules and mobile navigation implemented.
- [x] Reduced-motion handling for decorative video and reveal effects.
- [ ] **Verify:** Test every page at desktop, tablet and mobile widths.
- [ ] **Verify:** Complete keyboard-only, screen-reader and contrast checks.
- [ ] **Verify:** Check image/video loading, fallbacks and performance on slower connections.
- [ ] **Verify:** Test current Chrome, Edge, Firefox and Safari versions.

## Registration and profile demo
- [x] Registration fields for name, email, campus, study area/year, interests and biography.
- [x] Client-side required-field validation and password confirmation.
- [x] Live profile preview and password-strength indicator.
- [x] Save demo profile fields locally without saving the password.
- [x] Read local demo profile data on the Profile and Dashboard pages.
- [ ] **Blocked:** Implement real authentication and server-side validation.
- [ ] **Blocked:** Add institutional email verification and student eligibility rules.
- [ ] **Blocked:** Define secure profile storage, permissions, retention and account deletion.

## Dashboard and community
- [x] Browser-based focus timer with start, pause and reset.
- [x] Study checklist with locally persisted completion state and progress indicator.
- [x] Feed topic categories and illustrative starter posts.
- [x] Create feed posts with title, body and topic validation.
- [x] Persist feed posts in browser local storage.
- [x] Appreciate/unappreciate posts with saved reaction state.
- [x] Add comments to posts and persist them locally.
- [x] Delete posts created by the current local demo profile.
- [x] Filter posts by topic and search post content.
- [ ] **Blocked:** Connect shared student posts, comments and reactions through a backend/API.
- [ ] **Blocked:** Add moderation, reporting, spam controls and abuse-prevention workflows before public user-generated content.

## Privacy, quality and release
- [x] Add Privacy and Terms draft pages.
- [x] Align the draft Privacy notice with the current local-storage demo behaviour.
- [x] Document local setup and a GitHub Pages deployment route.
- [ ] **Blocked:** Obtain appropriate privacy/terms review before collecting real personal information.
- [ ] **Blocked:** Confirm permission/licensing for all published photos, logos and videos.
- [ ] **Verify:** Add and run automated tests and CI when a suitable test environment is selected.
- [ ] **Verify:** Deploy the site and verify the published URL, asset paths and navigation.
- [ ] **Verify:** Run final accessibility, responsive and cross-browser checks.

## Release gate
Do not describe this repository as a production student network until authentication, server-side storage, institutional eligibility, moderation, privacy review and media permissions are in place. The current Feed, Profile, Sign Up and Dashboard are browser-based demonstrations; local storage is not a secure account system and does not sync between visitors or devices.
