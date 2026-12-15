# Pixel Connect Architecture

## 1. Purpose
Pixel Connect is a student-focused community website concept for academic introductions, shared interests, campus connection and peer learning.

## 2. Current implementation
The repository is a static HTML/CSS/vanilla JavaScript frontend. The homepage is `index.html`; supporting pages live in `pages/`.

- `index.html`: campus-video hero, project introduction and feature sections.
- `pages/about.html`: project and campus story.
- `pages/feed.html`: illustrative student feed and topic categories.
- `pages/profile.html`: profile presentation populated from locally saved demo registration data.
- `pages/signup.html`: validated registration form and live profile preview; profile fields are stored in browser local storage.
- `pages/dashboard.html`: local study timer and checklist.
- `pages/privacy.html` and `pages/terms.html`: draft policy pages.

Shared styles are in `css/main.css`; shared navigation and presentation interactions are in `js/app.js`. Feature-specific browser logic is in `js/signup.js`, `js/profile.js` and `js/dashboard.js`.

## 3. Repository layers
| Layer | Location | Responsibility |
|---|---|---|
| Entry point | `index.html` | Homepage |
| Pages | `pages/` | About, Feed, Profile, Sign Up, Dashboard, Privacy and Terms |
| Styles | `css/` | Shared visual system and responsive page styling |
| Scripts | `js/` | Navigation, registration demo, profile rendering and dashboard tools |
| Media | `assets/images/`, `assets/video/` | Campus and student-life visuals |
| Brand | `assets/logos/` | Pixel Connect logo |
| Documentation | `docs/` | Architecture, decisions, limitations and delivery notes |

## 4. Current data and interaction flow
A visitor opens the homepage and navigates to Sign Up. The registration script validates the entered fields, checks for a duplicate local email and saves the profile fields (not the password) in `localStorage`. The Profile page reads that local record. The Dashboard saves its checklist state locally and runs a browser-based focus timer.

These are single-browser demonstrations. There is no server, database, account authentication, email verification or cross-device sync. The Feed displays illustrative content and is not a live multi-user feed.

## 5. Assets and presentation
The site uses the cream `#F4EDE0`, navy `#14213D` and coral `#FF6B5B` palette, DM Sans typography, campus photography, the Pixel Connect logo and local campus/student-life video. The shared navigation adapts to scrolling and mobile layouts.

## 6. Future architecture
Before moving beyond the prototype, define institutional eligibility, authentication, authorisation, privacy, moderation, retention and account deletion. Then select and document a backend, database and hosting approach. Do not present local demo data as secure production accounts.
