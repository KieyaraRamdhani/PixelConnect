# How to Deploy Pixel Connect

Pixel Connect is currently a static HTML, CSS and JavaScript project, so it can be published with GitHub Pages without a build step.

## Before publishing
1. I review the project checklist and known limitations.
2. I confirm that images, the logo and videos are approved for public use.
3. I keep the existing folder structure and relative asset paths intact.
4. I make sure no real student information or secrets have been added.
5. I remember that publishing the site does not turn the local demo into a live platform.

## Publish with GitHub Pages
1. Open the Pixel Connect repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the root folder.
5. Save the settings and wait for GitHub Pages to finish publishing.
6. Copy the published URL shown in the Pages settings.
7. Open the live site and test the homepage, navigation, page links, images, videos and browser interactions.

## Important details
- The homepage entry point is `index.html` in the repository root.
- There is no build command or package installation step.
- Links to assets from files in `pages/` use relative paths such as `../assets/images/`.
- Local storage belongs to the visitor's browser and is not shared between devices or visitors.
- GitHub Pages only hosts the frontend. It does not provide authentication, a database, email verification or shared feed functionality.

## After publishing
I record the published URL and date in the project notes. I also check responsive layouts, keyboard access, reduced-motion behaviour, colour contrast, asset loading and navigation on the live version.
