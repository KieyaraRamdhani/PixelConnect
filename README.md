# Pixel Connect

**A student-focused concept for academic connection and collaboration.**

Pixel Connect is being designed to help students build an academic presence, exchange ideas and connect with fellow students.

> **Current status:** The repository contains a static marketing website with illustrative Feed and Profile mockups. Student registration, accounts, profile management, posting, conversations and a live waitlist are not implemented.

## Homepage experience

- Full-screen campus video hero with a clear student-focused message.
- Fixed responsive navigation and primary Sign Up action.
- Product mockups showing the proposed Academic Feed and Student Profile.
- Feature cards labelled **Coming soon**.
- A three-step overview: Sign up → Build profile → Join conversations.
- Waitlist interest page (front-end preview only; no email is transmitted or stored).
- Privacy and Terms draft pages.
- Responsive layouts, keyboard focus styles, reduced-motion support and scroll-reveal enhancement.

## Technology

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Responsive styling and product mockups |
| JavaScript | Mobile navigation, reduced-motion handling and scroll reveals |
| DM Sans | Web typography, loaded from Google Fonts |

No backend, database, authentication provider or waitlist service is connected.

## Run locally

```bash
git clone https://github.com/KieyaraRamdhani/PixelConnect.git
```

Open `index.html` in a modern browser or use a local static server. Preserve the relative folder structure so local assets load correctly.

## Project structure

```text
PixelConnect/
├── assets/
│   ├── images/
│   ├── logos/
│   ├── techstacklogo/
│   └── video/
├── css/
│   ├── components.css
│   ├── main.css
│   └── responsive.css
├── docs/
├── js/
│   ├── app.js
│   ├── auth.js
│   ├── feed.js
│   └── profile.js
├── pages/
│   ├── about.html
│   ├── feed.html
│   ├── privacy.html
│   ├── profile.html
│   ├── signup.html
│   └── terms.html
└── index.html
```

## Important implementation notes

- Feed and Profile previews are CSS/HTML mockups, not screenshots of working application pages.
- The waitlist form is intentionally non-submitting until a real collection endpoint and privacy process are configured.
- Social proof such as testimonials, user counts or institutional partnerships has not been invented. Add it only when verified.
- The privacy and terms pages are launch placeholders and require review before real user data is collected.

## Documentation

See [docs/](docs/) for architecture, constraints, decisions, known issues, checklists, roadmap and maintenance notes.

## Project credit

Independent student project by the Pixel Connect project author. See the [GitHub repository](https://github.com/KieyaraRamdhani/PixelConnect).

## Current website experience

The public website now includes:
- A responsive shared navigation with a mobile menu.
- A scroll-responsive navigation bar: cream near the top, switching to navy with cream links and a cream Sign Up action when scrolling.
- A campus-video hero, project introduction and community section.
- Illustrative Academic Feed and Student Profile previews, clearly marked **Coming soon**.
- Feature cards and a three-step overview: Sign up → Build your profile → Join conversations.
- Privacy and Terms draft pages.
- Scroll-reveal presentation effects and reduced-motion handling.

## Brand palette

| Colour | Hex | Use |
|---|---|---|
| Cream | `#F4EDE0` | Main page background and light surfaces |
| Navy blue | `#14213D` | Navigation scroll state, headings and dark sections |
| Coral | `#FF6B5B` | Buttons, highlights and accents |

The How It Works section uses a cream background with navy typography and coral accents.

## Important status clarification

Pixel Connect is currently a static frontend website. The Feed and Profile are illustrative mockups, not live application features. Student registration, authentication, persistent profiles, posting and conversations are not implemented. The waitlist page is a frontend preview only and does not send or store email addresses. The Privacy and Terms pages are drafts that need review before any personal information is collected.

See [docs/](docs/) for the updated architecture, decisions, limitations, roadmap and maintenance notes.
