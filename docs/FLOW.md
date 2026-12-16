# How the Current Pixel Connect Demo Works

I use this document to explain the main visitor journeys through the prototype.

## Exploring the website
1. A visitor opens `index.html`.
2. They explore the introduction, campus visuals and feature sections.
3. They can use the navigation to open About, Feed, Profile, Dashboard or Sign Up.

## Creating a local demo profile
1. Open `pages/signup.html`.
2. Enter a name, email, campus or study mode, study area, study year, interests and biography.
3. Review the live profile preview.
4. Enter and confirm a demo password. The form checks it, but does not save it.
5. Accept the prototype notice and submit the form.
6. The browser saves the profile fields in `localStorage` and opens the Profile page.

## Viewing the profile
The Profile page reads the locally saved demo profile and displays the available student details. If there is no saved profile, it shows example content.

## Using the Dashboard
1. Open `pages/dashboard.html`.
2. Start, pause or reset the focus timer.
3. Mark study checklist items as complete.
4. The checklist state is saved in the current browser.

## Using the Feed
1. Open `pages/feed.html`.
2. Write a post and choose a topic.
3. Select **Post** to add it to the local feed.
4. Use **For you** or **Latest** to change the order.
5. Use topic filters or search to narrow the posts.
6. Appreciate a post, open its comments or add a reply.
7. Posts created by the current local demo profile can be deleted.

The Feed saves its content in the current browser. Posts and comments are not published to other visitors.

## Data boundary
All of these interactions run in the browser. There is no server, verified student account or cross-device sync. This flow demonstrates the proposed experience rather than a production account lifecycle.
