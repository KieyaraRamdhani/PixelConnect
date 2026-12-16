# Pixel Connect

<div align="center">
  <img src="assets/logos/pixelconnectlogo.png" alt="Pixel Connect logo" width="112">
  <h2>A student-focused space for connection, learning and collaboration.</h2>
  <p>Connecting students through ideas, learning and community.</p>
  <img src="assets/images/campus01.jpg" alt="Campus life" width="48%" height="260" style="object-fit: cover;">
  <img src="assets/images/students.jpg" alt="Students on campus" width="48%" height="260" style="object-fit: cover;">
</div>

---

## About the project

I created Pixel Connect as a student community website concept. I wanted to explore how a digital campus space could help students introduce themselves, discover shared interests, exchange academic ideas and stay connected to student life.

I built the current version as a responsive front-end prototype using HTML, CSS and vanilla JavaScript. I focused on creating a clear visual identity, campus-inspired storytelling and useful interactions across the different pages.

> **Current status:** Pixel Connect is a front-end prototype, not a live student network. There is no backend, database or real authentication. Registration, profiles, the dashboard and feed use browser-based demo behaviour. Information saved in local storage stays in that browser and is not shared with other visitors.

## Design direction

I wanted the interface to feel like a mix of a modern university experience and a polished technology product. I use campus photography, video, editorial-style sections and a consistent visual identity.

| Colour | Hex | How I use it |
|---|---|---|
| Cream | `#F4EDE0` | Main background and light surfaces |
| Navy | `#14213D` | Navigation, headings and darker sections |
| Coral | `#FF6B5B` | Highlights, actions and accents |

I use DM Sans for the main interface typography, with system fallbacks if Google Fonts is unavailable.

## Pages and features

| Page | What I built |
|---|---|
| Home — `index.html` | Campus video hero, project introduction, feature sections, photo-led content and navigation |
| About — `pages/about.html` | The idea behind Pixel Connect and its student-community focus |
| Feed — `pages/feed.html` | Local demo feed with post creation, comments, reactions, search, topic filters and sorting |
| Profile — `pages/profile.html` | Student profile presentation that can read locally saved demo profile details |
| Sign Up — `pages/signup.html` | Registration form, client-side validation, password confirmation and live profile preview |
| Dashboard — `pages/dashboard.html` | Browser-based focus timer, study checklist and progress display |
| Privacy — `pages/privacy.html` | Draft privacy information for the prototype |
| Terms — `pages/terms.html` | Draft terms for the prototype |

### How the demo works

1. Open the Sign Up page and enter the requested profile details.
2. Use the live preview to check how the profile information will look.
3. Submit the form. The browser saves the demo profile fields locally; it does not save the password.
4. Visit the Profile page to view the saved demo information.
5. Use the Dashboard to run the focus timer and update the study checklist.
6. Open the Feed to create local demo posts, search and filter content, react to posts and add comments.

The feed stores posts and comments in the current browser. It is useful for demonstrating the interaction, but it does not publish content to a shared student community.

## Technology

- **HTML5** for page structure.
- **CSS3** for layouts, responsive styling, visual effects and shared design.
- **Vanilla JavaScript** for form validation, navigation, feed interactions and dashboard tools.
- **Browser local storage** for demo profile, feed and checklist data.
- **DM Sans** for typography.
- **Local image and video assets** for campus-focused visuals.

I have not added a frontend framework, package manager, database or backend service.

## Run it locally

Clone the repository:

```bash
git clone https://github.com/KieyaraRamdhani/PixelConnect.git
cd PixelConnect
```

You can open `index.html` in a browser. I recommend using a local static server so relative links and media paths behave consistently:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

Keep the folder structure intact so the pages can find the stylesheets, scripts, logo, images and videos.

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
│   ├── main.css         # Shared and page-specific styling
│   └── responsive.css
├── docs/                # Project documentation
├── js/
│   ├── app.js           # Shared navigation and interface behaviour
│   ├── auth.js          # Reserved for future authentication work
│   ├── dashboard.js     # Focus timer and checklist
│   ├── feed.js          # Local feed interactions
│   ├── profile.js       # Local profile display
│   └── signup.js        # Registration validation and demo profile creation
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

I keep the project notes in [`docs/`](docs/):

- [Architecture](docs/ARCHITECTURE.md)
- [Known issues and limitations](docs/BUGS.md)
- [Project checklist](docs/CHECKLIST.md)
- [Constraints](docs/CONSTRAINTS.md)
- [Project decisions](docs/DECISION.md)
- [Dependencies](docs/DEPENDENCIES.md)
- [Deployment guide](docs/DEPLOYMENT.md)
- [Change log](docs/DIFF.md)
- [Environment configuration](docs/ENV.template.md)
- [User flow](docs/FLOW.md)
- [Project mental model](docs/MENTAL-MODEL.md)
- [Data models](docs/MODELS.md)
- [Roadmap](docs/ROADMAP.md)
- [Rollback and recovery](docs/ROLLBACK.md)

## What still needs work

I still need to test the pages across screen sizes and browsers, review accessibility and performance, and confirm that I have permission to publish all campus media. The Privacy and Terms pages also need proper review before the project collects real personal information.

For Pixel Connect to become a real student platform, I would need to add secure authentication, institutional verification, a backend and database, shared community features, moderation and clear privacy controls. Until then, all current interactions should be treated as local demonstrations.

## Repository

[View Pixel Connect on GitHub](https://github.com/KieyaraRamdhani/PixelConnect)
