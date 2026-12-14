# PixelConnect

![PixelConnect logo](assets/logos/pixelconnectlogo.png)

**A student-focused digital space for academic connection and collaboration.**

PixelConnect is a web project intended to help students within an educational institution connect, share academic ideas and participate in a more focused learning community.

> **Project status:** Early frontend foundation. The current working interface is a static homepage. Student accounts, profiles, feeds, posting and backend services are planned concepts and are not implemented yet.

## Overview

Unlike general-purpose social platforms, PixelConnect is being designed around an academic community. The long-term vision is to provide a place where students can build academic profiles, share ideas and engage with peers in their institution.

## Current homepage

The homepage currently includes:
- A full-screen campus video hero.
- A heading, introductory paragraph and supporting tagline displayed over the video.
- A dark overlay to keep the text readable.
- A **Learn More** button linking to `pages/about.html`.
- A **Sign Up** button linking to `pages/signup.html`.
- Responsive styling maintained in a dedicated CSS file.

The About and Sign Up destination files are placeholders and still need to be built.

## Technology stack

| Technology | Use |
|---|---|
| HTML5 | Page structure and content |
| CSS3 | Layout, visual styling and responsive presentation |
| JavaScript | Reserved for future client-side functionality |

No third-party framework, package manager, backend, database or authentication provider is currently configured.

## Repository structure

```text
PixelConnect/
├── assets/
│   ├── images/          # University image assets
│   ├── logos/           # PixelConnect logo
│   ├── techstacklogo/   # Technology logo assets
│   └── video/           # Homepage campus video
├── css/
│   ├── components.css   # Reserved for reusable component styles
│   ├── main.css         # Current homepage styles
│   └── responsive.css   # Reserved for responsive styles
├── docs/                # Project documentation
├── js/
│   ├── app.js           # Reserved for application logic
│   ├── auth.js          # Reserved for authentication logic
│   ├── feed.js          # Reserved for feed functionality
│   └── profile.js       # Reserved for profile functionality
├── pages/
│   ├── about.html       # About page (placeholder)
│   ├── feed.html        # Feed page (placeholder)
│   ├── profile.html     # Profile page (placeholder)
│   └── signup.html      # Sign-up page (placeholder)
└── index.html           # Homepage entry point
```

## Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/KieyaraRamdhani/PixelConnect.git
   ```
2. Open the project folder.
3. Open `index.html` in a modern browser, or serve the folder with a local static development server.
4. Keep the `assets/` and `css/` directories in their existing relative locations so the homepage media and styles load correctly.

There are currently no install commands or build steps.

## Documentation

Project planning and technical notes are in the [docs folder](docs/):

- [Architecture](docs/ARCHITECTURE.md)
- [Known issues and limitations](docs/BUGS.md)
- [Implementation checklist](docs/CHECKLIST.md)
- [Constraints](docs/CONSTRAINTS.md)
- [Decision log](docs/DECISION.md)
- [Dependencies](docs/DEPENDENCIES.md)
- [Change log](docs/DIFF.md)
- [Environment configuration](docs/ENV.template.md)
- [Application flow](docs/FLOW.md)
- [Project mental model](docs/MENTAL-MODEL.md)
- [Conceptual data models](docs/MODELS.md)
- [Roadmap](docs/ROADMAP.md)
- [Rollback and recovery](docs/ROLLBACK.md)

## Planned direction

1. Complete the public About and Sign Up pages.
2. Define the student registration and verification requirements.
3. Design student profiles and the academic feed.
4. Decide on backend, database and authentication services.
5. Implement privacy, moderation, accessibility and testing requirements.

See the [roadmap](docs/ROADMAP.md) for the current task breakdown.

## Contributing

For changes, keep HTML, CSS and JavaScript responsibilities separate. Update the relevant documentation when implementation or technical decisions change. Do not commit credentials, private student data or other secrets.

## License

No license has been specified yet. All rights remain with the respective copyright holders until a license is added.
