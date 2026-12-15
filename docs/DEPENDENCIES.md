# Dependencies

## Runtime
Pixel Connect currently has no third-party JavaScript/CSS packages, package manifest or build configuration. The site uses browser-native HTML, CSS and JavaScript.

## External resource
- **Google Fonts / DM Sans:** loaded through a stylesheet link. System font fallbacks should remain available if the font service cannot be reached.

## Browser features used
- DOM event listeners for navigation and forms.
- `localStorage` for the local demo profile and dashboard checklist.
- `IntersectionObserver` and `matchMedia` for presentation/reduced-motion behaviour where supported.
- Native HTML video for local campus/student-life media.

## Local assets
| Asset location | Purpose |
|---|---|
| `assets/logos/pixelconnectlogo.png` | Brand logo |
| `assets/images/` | Campus, university, graduation and student-life photography |
| `assets/video/` | Campus and student-life video |
| `assets/techstacklogo/` | Technology-stack graphics |

## Development
A modern browser is sufficient to preview the static site. A local static server is recommended so relative paths work consistently.

## Not currently configured
There is no frontend framework, CSS framework, authentication SDK, database client, backend SDK, API integration or environment variable requirement. Select and document dependencies only when a concrete feature requires them.
