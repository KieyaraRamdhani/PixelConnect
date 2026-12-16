# Dependencies and Browser Requirements

I have kept Pixel Connect lightweight. The current version does not depend on a JavaScript framework or a package installation step.

## Project dependencies
| Dependency | Use |
|---|---|
| HTML5 | Page structure and forms |
| CSS3 | Layout, responsive styling and visual presentation |
| Vanilla JavaScript | Navigation, validation, feed interactions and dashboard tools |
| DM Sans / Google Fonts | Main interface typography |
| Browser local storage | Demo profile, feed and checklist persistence |

## Browser features
The project uses DOM events, `localStorage`, `IntersectionObserver` and `matchMedia` for browser-side behaviour, as well as native HTML video for campus media.

## Local assets
| Location | Purpose |
|---|---|
| `assets/logos/pixelconnectlogo.png` | Pixel Connect logo |
| `assets/images/` | Campus, university, graduation and student-life photography |
| `assets/video/` | Campus and student-life video |
| `assets/techstacklogo/` | Technology-stack graphics |

## Development setup
A modern browser is enough to preview the static site. I recommend running a local static server from the repository root so relative paths work consistently.

## Not currently included
I have not configured a frontend framework, CSS framework, package manager, database client, authentication SDK, backend SDK, API integration or environment variables. I will only add dependencies when a feature requires them and I can explain why they are needed.
