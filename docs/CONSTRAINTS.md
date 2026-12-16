# Project Constraints

I keep these constraints documented so that the current prototype is not mistaken for a finished platform.

## Technical constraints

- I am using standard HTML, CSS and vanilla JavaScript.
- There is no frontend framework, package manager, build system or backend configured.
- Shared and page-specific styling is maintained in `css/`.
- Browser-side scripts are maintained in `js/`.
- Images, logos and videos are loaded from repository-relative paths.
- The current demo profile, feed and checklist use browser local storage.
- The site depends on normal browser features and a modern browser for the intended experience.

## Product constraints

- Pixel Connect is designed around students and an educational community.
- The concept focuses on academic connection, shared interests, learning and campus life.
- Student privacy, access control and moderation will be important if real accounts and user-generated content are introduced.
- The current project does not verify an institution or confirm whether a visitor is a student.

## Current implementation limits

- Sign Up validates form input but does not create a secure account.
- Password values are not saved.
- Profile fields are stored only in the current browser.
- Feed posts, comments and reactions are local to the browser and are not visible to other visitors.
- The Dashboard timer and checklist run in the browser; checklist state is stored locally.
- Privacy and Terms pages are drafts.
- DM Sans is loaded from Google Fonts, so the browser needs an internet connection for that font; system fallbacks are available.
- Large video assets may affect loading on slower connections.

## Decisions still to make

- Which institutions and students should be eligible?
- How should student identity be verified?
- Which backend, database and hosting services should I use?
- What information is actually necessary to collect?
- Who should be able to see profile and feed information?
- How long should data be kept, and how can a user delete it?
- What moderation and reporting process is needed?
- Which browsers, devices and performance targets should be supported?

## Brand colours

| Colour | Hex | Current role |
|---|---|---|
| Cream | `#F4EDE0` | Main background and light surfaces |
| Navy | `#14213D` | Navigation, headings and dark sections |
| Coral | `#FF6B5B` | Actions, highlights and accents |
