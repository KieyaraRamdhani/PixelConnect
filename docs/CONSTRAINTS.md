# Project Constraints

## Confirmed technical constraints
- The current frontend uses standard HTML, CSS and vanilla JavaScript.
- No framework, package manager, build system or backend is configured.
- Shared styling is maintained in `css/main.css`; scripts are stored in `js/`.
- Local assets are referenced using repository-relative paths.
- Native HTML video is used for campus and student-life media.
- Demo registration/profile and dashboard checklist data use browser local storage.

## Product constraints
- The intended audience is students within an educational community.
- The concept focuses on academic connection, shared interests and student life.
- Student privacy, appropriate access controls and moderation will be essential before real accounts or user-generated content are introduced.
- The repository does not define a verified institution access process or production data-protection workflow.

## Current implementation constraints
- Sign-up is a front-end demo. It validates form input and stores profile fields in the current browser only.
- Password values are not stored. No real authentication or password service is connected.
- Profile data does not sync across browsers or devices.
- Dashboard timer and checklist operate locally; checklist state is stored in local storage.
- Feed posts are illustrative; posting and conversations are not connected.
- Privacy and Terms pages are drafts.
- External DM Sans font loading requires network access; system fallbacks should remain.
- Campus video assets are sizeable and may affect loading on mobile connections.

## Open questions
- Which institutions and students may join?
- What verification method is appropriate?
- Which backend, database and hosting services will be selected?
- What data is necessary, who may view it and how long is it retained?
- What moderation and reporting processes are required?
- What performance and browser support targets should be met?

## Brand tokens
| Colour | Hex | Use |
|---|---|---|
| Cream | `#F4EDE0` | Main background and light surfaces |
| Navy | `#14213D` | Navigation, headings and dark sections |
| Coral | `#FF6B5B` | Buttons, highlights and accents |
