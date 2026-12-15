# Dependencies

## Current runtime dependencies
PixelConnect currently has no third-party JavaScript or CSS package dependencies and no package manifest/build configuration.

The homepage uses browser-native capabilities:
- HTML for page structure.
- CSS for layout and styling.
- Native HTML video for the campus background.

## Local assets
| Asset | Purpose |
|---|---|
| `assets/logos/pixelconnectlogo.png` | Favicon / brand logo |
| `assets/video/campusvideo1.mp4` | Homepage hero video |
| `assets/images/universityimage1.jpg` | Available image asset |
| `assets/images/universityimage2.jpg` | Available image asset |
| `assets/techstacklogo/HTML5.png` | Technology-stack graphic |

## Development requirements
A modern web browser is sufficient to preview the static homepage. A local static web server is recommended for consistent path handling while developing.

## Future dependencies
No authentication SDK, database client, framework, icon library or CSS framework has been selected. Add a dependency only when a concrete feature requires it, and document its purpose, version and maintenance implications here.

## Current external resources and browser capabilities
- **Google Fonts / DM Sans:** loaded through a stylesheet link in the public pages. Keep system-font fallbacks so the site remains readable if the font service is unavailable.
- **Browser APIs:** `IntersectionObserver`, `matchMedia`, event listeners and the native video API are used by client-side scripts for presentation behaviour. These enhancements should fail gracefully where unsupported.

There is still no framework, package manifest, backend SDK, authentication library, database client or waitlist provider configured. No environment variables are currently required for the static site.
