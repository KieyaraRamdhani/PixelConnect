<div align="center">
  <img src="assets/logos/pixelconnectlogo.png" alt="Pixel Connect logo" width="112">
  <h1>Pixel Connect</h1>
  <p><strong>A student-focused space for connection, learning and collaboration.</strong></p>
  <p>
    <img src="assets/images/campus01.jpg" alt="Campus life" width="48%">
    <img src="assets/images/students.jpg" alt="Students on campus" width="48%">
  </p>
  <p><em>Connecting students through ideas, learning and community.</em></p>
</div>

---

## About the project

Pixel Connect is an independent student community website concept. It explores how students could introduce themselves, discover shared interests, exchange academic ideas and stay organised around campus life.

The project is built as a responsive front-end prototype using HTML, CSS and vanilla JavaScript. It uses a campus-inspired visual identity, locally stored demo profile data and illustrative community content.

> **Prototype status:** This repository does not yet have a backend or real authentication. The registration page creates a demo profile in the current browser using local storage. The dashboard checklist and study timer run in the browser. The feed supports local demo posts, comments, reactions, search and topic filters; it is not a live multi-user social feed.

## Visual direction

The website uses a consistent editorial style and the original Pixel Connect palette.

| Colour | Hex | Role |
|---|---|---|
| Cream | `#F4EDE0` | Main background and light surfaces |
| Navy | `#14213D` | Navigation, headings and dark sections |
| Coral | `#FF6B5B` | Actions, highlights and accents |

### Campus photo wall

The project uses local photography and video from the `assets/` directory to give the pages a campus atmosphere.

<p align="center">
  <img src="assets/images/universityimage1.jpg" alt="University campus view" width="49%">
  <img src="assets/images/universityimage2.jpg" alt="University campus scene" width="49%">
</p>
<p align="center">
  <img src="assets/images/graduation.jpg" alt="Graduation" width="32%">
  <img src="assets/images/pexels-sasha-zilov-2148192686-30719244.jpg" alt="Student life" width="32%">
  <img src="assets/images/campus01.jpg" alt="Campus" width="32%">
</p>

## Pages and current features

| Page | What it contains | Status |
|---|---|---|
| Home — `index.html` | Campus video hero, project introduction, feature sections and navigation | Front-end implemented |
| About — `pages/about.html` | Project story and campus-focused content | Front-end implemented |
| Feed — `pages/feed.html` | Example student posts and topic categories | Illustrative prototype |
| Profile — `pages/profile.html` | Student profile layout populated from local demo registration data | Local demo |
| Sign Up — `pages/signup.html` | Registration form, field validation, password confirmation and live profile preview | Local demo; no real authentication |
| Dashboard — `pages/dashboard.html` | Focus timer, study checklist, progress indicator and page shortcuts | Browser-only tools |
| Privacy — `pages/privacy.html` | Privacy information draft | Requires review |
| Terms — `pages/terms.html` | Terms draft | Requires review |

### Registration journey

1. Open **Sign Up** and complete the student profile form.
2. Preview your name, campus, biography and interests as you type.
3. Submit the form to save a demo profile in this browser.
4. View the profile page and use the dashboard tools.

The demo registration stores profile fields in `localStorage`; it does not store the password, verify a student email, create a server account or sync across devices. Do not enter a password used on another service.

## Technology

- **HTML5** — semantic page structure.
- **CSS3** — responsive layouts, shared design system, transitions and page styling.
- **Vanilla JavaScript** — navigation, form validation, local demo profile, dashboard timer and checklist.
- **DM Sans** — interface typography, with system fallbacks.
- **Browser local storage** — local-only demo profile and dashboard checklist.

No framework, package manager, database, authentication provider or backend service is currently configured.

## Run locally

Clone the repository:

```bash
git clone https://github.com/KieyaraRamdhani/PixelConnect.git
cd PixelConnect
```

Open `index.html` in a modern browser, or start a local static server from the project root. For example, if Python is installed:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

Keep the repository's relative folder structure intact so the images, logo, stylesheets, scripts and videos resolve correctly.

## Project structure

```text
PixelConnect/
├── assets/
│   ├── images/          # Campus, university and student-life photography
│   ├── logos/           # Pixel Connect logo
│   ├── techstacklogo/   # Technology logo assets
│   └── video/           # Campus and student-life video
├── css/
│   ├── components.css
│   ├── main.css         # Shared site and page styling
│   └── responsive.css
├── docs/                # Architecture, decisions, roadmap and project notes
├── js/
│   ├── app.js           # Shared navigation and presentation behaviour
│   ├── auth.js          # Reserved for future authentication work
│   ├── dashboard.js     # Local focus timer and checklist
│   ├── feed.js          # Reserved for future feed functionality
│   ├── profile.js       # Reads local demo profile data
│   └── signup.js        # Registration form validation and local profile creation
├── pages/
│   ├── about.html
│   ├── dashboard.html
│   ├── feed.html
│   ├── privacy.html
│   ├── profile.html
│   ├── signup.html
│   └── terms.html
└── index.html
```

## Documentation

Project documentation is maintained in [`docs/`](docs/):

- [Architecture](docs/ARCHITECTURE.md)
- [Known issues and limitations](docs/BUGS.md)
- [Project checklist](docs/CHECKLIST.md)
- [Constraints](docs/CONSTRAINTS.md)
- [Architecture and product decisions](docs/DECISION.md)
- [Dependencies](docs/DEPENDENCIES.md)
- [Change log](docs/DIFF.md)
- [Environment template notes](docs/ENV.template.md)
- [User flow](docs/FLOW.md)
- [Project mental model](docs/MENTAL-MODEL.md)
- [Conceptual data models](docs/MODELS.md)
- [Roadmap](docs/ROADMAP.md)
- [Rollback and recovery](docs/ROLLBACK.md)
- [Deployment guide](docs/DEPLOYMENT.md)

## Important limitations and next steps

- Registration is a front-end demonstration, not secure account creation.
- Demo profile and checklist data are stored only in the current browser.
- No institutional email verification, password handling, backend, database or cross-device synchronisation exists.
- Feed content is illustrative; posts, comments, reactions and messaging are not connected to a service.
- Privacy and Terms pages are drafts and need review before collecting real personal information.
- Campus images and videos should only be published where the project has permission to use them.
- Responsive behaviour, accessibility, keyboard navigation, media performance and all page links should be manually tested before release.

## Project

[View Pixel Connect on GitHub](https://github.com/KieyaraRamdhani/PixelConnect)
