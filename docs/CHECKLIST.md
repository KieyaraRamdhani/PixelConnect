# Pixel Connect Project Checklist

I use this checklist to track what I have built and what still needs attention. A checked item means the feature is present in the repository; it does not automatically mean it has passed full browser or accessibility testing.

## Website and visual experience

- [x] Build the homepage with a campus video hero.
- [x] Create shared navigation and a mobile menu.
- [x] Add scroll-responsive navigation styling.
- [x] Establish the cream `#F4EDE0`, navy `#14213D` and coral `#FF6B5B` brand palette.
- [x] Build Home, About, Feed, Profile, Sign Up and Dashboard pages.
- [x] Add Privacy and Terms draft pages.
- [x] Add campus photography and video assets.
- [x] Add a campus photo-wall/carousel experience.
- [x] Implement responsive layout rules and reduced-motion handling.
- [ ] **Test:** Check every page at desktop, tablet and mobile widths.
- [ ] **Test:** Complete keyboard-only, screen-reader and colour-contrast checks.
- [ ] **Test:** Check image/video fallbacks and loading performance.
- [ ] **Test:** Check current Chrome, Edge, Firefox and Safari.

## Registration and profile demo

- [x] Add student profile fields to the registration form.
- [x] Add client-side validation and password confirmation.
- [x] Add a live profile preview and password-strength feedback.
- [x] Save demo profile fields in local storage without saving the password.
- [x] Display the locally saved profile on the Profile page.
- [ ] **Future work:** Add real authentication and server-side validation.
- [ ] **Future work:** Decide how institutional email verification should work.
- [ ] **Future work:** Define profile permissions, secure storage, retention and account deletion.

## Feed and study space

- [x] Add example student posts and topic categories.
- [x] Allow visitors to create local demo posts.
- [x] Save feed posts in browser local storage.
- [x] Add For you and Latest sorting.
- [x] Add topic filters and feed search.
- [x] Add post reactions and comments.
- [x] Allow the current local demo profile to delete its own posts.
- [x] Add a focus timer to the Dashboard.
- [x] Add a study checklist with saved completion state.
- [ ] **Future work:** Connect posts, comments and reactions to a shared backend.
- [ ] **Future work:** Add moderation, reporting, spam prevention and privacy controls before allowing public user-generated content.

## Privacy, quality and release

- [x] Add Privacy and Terms draft pages.
- [x] Document how the current local-storage demo works.
- [x] Add local setup and GitHub Pages deployment instructions.
- [ ] **Review:** Have the Privacy and Terms content reviewed before collecting real personal information.
- [ ] **Confirm:** Check permission/licensing for all published images, logos and videos.
- [ ] **Test:** Add and run automated tests when a suitable test setup is chosen.
- [ ] **Test:** Deploy the site and verify the live URL, links and asset paths.
- [ ] **Test:** Complete accessibility, responsive and cross-browser checks.

## Before calling it a live platform

I will not describe Pixel Connect as a production student network until it has secure authentication, student eligibility checks, server-side storage, moderation, reviewed privacy practices and confirmed media permissions. The current profile, feed and dashboard interactions are browser demonstrations, not shared services.
