# Deployment Guide

Pixel Connect is a static HTML, CSS and JavaScript project. It can be hosted on GitHub Pages without a build step.

## Before publishing
1. Review the project checklist, especially media permissions, privacy/terms review and browser testing.
2. Confirm that every image, logo and video is approved for public use.
3. Keep the existing relative asset paths and folder structure intact.
4. Do not add real student data or describe the browser demo as production authentication.

## Publish with GitHub Pages
1. Open the repository on GitHub.
2. Select **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the main branch and root folder, then save.
5. Wait for GitHub Pages to publish and use the URL shown in the Pages settings.
6. Open the published URL and test the homepage, every page link, images, video, navigation and local demo interactions.

## Important notes
- The entry point is the root index.html.
- This project has no build command or package installation step.
- Keep links and assets relative (for example, ../assets/images/... from files in pages/).
- Browser local storage belongs to the visitor's browser and is not shared across devices.
- A successful static deployment does not provide authentication, a database, email verification or multi-user feed functionality.

## After publishing
Record the published URL and date in the project release notes. Re-run responsive, keyboard, reduced-motion, contrast and cross-browser checks against the live site.