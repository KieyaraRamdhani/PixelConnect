# PixelConnect Architecture

## 1. Purpose
PixelConnect is intended to be a structured academic community website for learners within an educational institution. Its planned capabilities include student profiles, academic posts, peer engagement and collaboration.

## 2. Current implementation
The repository currently contains a static HTML/CSS landing page. The home page is `index.html`; it loads `css/main.css`, displays a full-viewport campus video and presents introductory copy with two calls to action.

- **Learn More** links to `pages/about.html`.
- **Sign Up** links to `pages/signup.html`.
- The hero video is `assets/video/campusvideo1.mp4`.
- The favicon/logo is `assets/logos/pixelconnectlogo.png`.

The destination pages and JavaScript files are currently empty placeholders. There is no server, database, authentication provider or API integration in the current implementation.

## 3. Repository layers
| Layer | Location | Responsibility |
|---|---|---|
| Entry point | `index.html` | Homepage structure and content |
| Styles | `css/main.css` | Global and homepage presentation, hero, buttons and responsive rules |
| Future styles | `css/components.css`, `css/responsive.css` | Reserved for reusable components and separated responsive rules |
| Future scripts | `js/` | Reserved for application, authentication, feed and profile behaviour |
| Future pages | `pages/` | Reserved for About, Feed, Profile and Sign Up screens |
| Static assets | `assets/` | Logo, images, technology logo and video |

## 4. Current request flow
A visitor opens `index.html`. The browser loads the stylesheet and local media assets, then renders the hero. The visitor can follow either call-to-action link. The destination HTML files need implementation before those routes provide useful page content.

## 5. Future architecture direction
When the product expands, separate presentation, client-side behaviour and any server-side services. Add authentication and persistent storage only after selecting and documenting appropriate providers, data rules and security requirements. Do not treat planned features as implemented until they exist and have been tested.
