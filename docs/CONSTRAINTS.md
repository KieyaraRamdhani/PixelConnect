# Project Constraints

## Confirmed technical constraints
- The current frontend uses standard HTML, CSS and JavaScript.
- The homepage is a static page; no framework or build system is currently configured.
- Styles for the homepage are stored in `css/main.css` and linked from `index.html`.
- Local assets are referenced with repository-relative paths.
- The hero video uses native HTML video with `autoplay`, `muted`, `loop` and `playsinline`.

## Product and delivery constraints
- The target audience is students within an educational institution.
- The product is intended to support academic connection rather than operate as a general commercial social network.
- Student privacy and appropriate access controls will be important if profiles or user-generated content are introduced.
- The existing repository does not yet define an institution verification process, moderation policy or data-protection workflow.

## Unknowns to resolve
- Whether access will be restricted to one institution or support multiple institutions.
- Whether accounts require institutional email verification or another verification method.
- Which backend, database and hosting platform (if any) will be used.
- What student data may be collected and who can view it.
- The final brand colour values and detailed design tokens.
- Browser support targets and performance budgets.

Do not assume an unresolved item is a confirmed requirement. Record decisions in `DECISION.md`.

## Current implementation constraints
- The public website remains a static HTML/CSS/JavaScript frontend; no backend or database is configured.
- `js/app.js` provides browser-side navigation and presentation interactions only.
- The Feed and Profile areas are illustrative interface previews, not connected product features.
- The waitlist interface is frontend-only and does not transmit or store email addresses.
- Privacy and Terms pages are draft content and need review before collecting personal information.
- External font loading may depend on network access; fallback fonts should remain available.

## Current brand tokens
| Colour | Hex | Intended use |
|---|---|---|
| Cream | `#F4EDE0` | Main page background and light surfaces |
| Navy blue | `#14213D` | Navigation scroll state, headings and structural elements |
| Coral | `#FF6B5B` | Buttons, highlights and accents |

The navigation uses a light treatment at the top and a navy treatment after scrolling. The active Home link is transparent. The How It Works section uses cream with navy typography and coral accents.
