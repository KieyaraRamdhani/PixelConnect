# How I Structured Pixel Connect

## Why I built it this way

I started Pixel Connect as a student-community concept and kept the first version lightweight. I wanted to focus on the experience and understand how the pages and interactions fit together before introducing a backend or framework.

The current project is a static website built with HTML, CSS and vanilla JavaScript. The homepage is `index.html`, supporting pages are in `pages/`, styles are in `css/`, and browser-side functionality is in `js/`.

## Main parts of the project

| Part | Location | Responsibility |
|---|---|---|
| Homepage | `index.html` | Introduces the project and links to the main pages |
| Pages | `pages/` | About, Feed, Profile, Sign Up, Dashboard, Privacy and Terms |
| Styles | `css/` | Shared design, page layouts and responsive rules |
| Scripts | `js/` | Navigation, registration, profile, feed and dashboard behaviour |
| Images and video | `assets/images/`, `assets/video/` | Campus and student-life visuals |
| Brand assets | `assets/logos/` | Pixel Connect logo |
| Documentation | `docs/` | Decisions, limitations, plans and technical notes |

## How the current interactions work

- **Sign Up:** `signup.js` validates the form, checks for an existing local email and saves profile fields in browser local storage. It does not save the password or create a server account.
- **Profile:** `profile.js` reads the locally saved demo profile and displays the available details. A visitor without a saved profile sees example content.
- **Dashboard:** `dashboard.js` runs the focus timer and stores checklist completion in local storage.
- **Feed:** `feed.js` loads starter posts and locally saved posts. Visitors can create posts, search, filter by topic, switch between For you and Latest, appreciate posts, comment and delete their own locally created posts.
- **Shared interface:** `app.js` handles shared navigation and presentation behaviour.

## Data boundary

The browser is currently the only place where demo data is stored. There is no API, server, database, authentication provider, institutional email verification or cross-device synchronisation. A post created in one browser will not appear for another visitor.

I keep this distinction clear because the interface demonstrates what the experience could look like, but it is not yet a production student platform.

## Visual system

I use the Pixel Connect palette: cream `#F4EDE0`, navy `#14213D` and coral `#FF6B5B`. DM Sans provides the main typography. Campus photography and video help give the pages a recognisable student-life identity.

## What I would change before production

I would first define student eligibility, authentication, access permissions, privacy, moderation, data retention and account deletion. After that, I would choose a backend, database and hosting setup and document how the frontend communicates with those services.
