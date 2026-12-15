# Application Flow

## Current homepage flow
1. A visitor opens `index.html`.
2. The browser reads the page metadata and loads `css/main.css`.
3. The browser renders the campus video as the hero background.
4. The dark overlay is rendered above the video to improve text readability.
5. The visitor reads the heading, supporting paragraph and tagline.
6. The visitor chooses one of the two links:
   - **Learn More** opens `pages/about.html`.
   - **Sign Up** opens `pages/signup.html`.
7. Those destination files are currently placeholders, so their full user journeys are not implemented yet.

## Intended future student journey
The product concept anticipates students discovering the platform, learning about its purpose, creating an account, setting up an academic profile and participating in an institution-focused community.

This is a proposed product flow, not current working functionality. Authentication, profile creation, posting, feed interactions and persistence still need to be designed and implemented.

## Current homepage visitor flow
1. Visitor opens `index.html`; the browser loads the shared stylesheet and local media.
2. The visitor sees the campus-video hero and can navigate through the shared menu.
3. The navigation starts in a cream treatment. After scrolling, `js/app.js` applies the scroll-state class and the navigation changes to navy with cream links and a cream Sign Up action. The active Home link remains transparent.
4. The visitor can review the introduction, concept previews, feature cards and the proposed three-step student journey.
5. The How It Works section uses a cream background with navy text and coral accents.
6. The visitor can open About, Feed, Profile, Sign Up, Privacy or Terms pages.
7. The waitlist page is a frontend preview only; it does not submit or persist email addresses.

The student journey shown on the website is a product concept. Account creation, profile persistence, posting and conversations are not currently functional.
