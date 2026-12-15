# Pixel Connect User Flow

## Public visitor
1. Open `index.html`.
2. Explore the project introduction and campus media.
3. Navigate to About, Feed, Profile, Dashboard or Sign Up.

## Local demo registration
1. Open `pages/signup.html`.
2. Enter name, student email, campus/study mode, study area, study year, interests and a short biography.
3. Review the live profile preview.
4. Enter and confirm a demo password. The form validates it but does not save it.
5. Accept the prototype notice and submit.
6. The browser saves the profile fields in `localStorage` and navigates to `pages/profile.html`.

## Profile
The Profile page reads the saved local demo profile and displays the student's name, study information, biography and interests. If no local profile exists, the page shows its example content.

## Dashboard
1. Open `pages/dashboard.html`.
2. Start, pause or reset the 25-minute focus timer.
3. Tick off study checklist items.
4. Checklist completion is saved in the current browser's local storage.

## Feed
The Feed page demonstrates example student posts and academic topic categories. It does not currently support publishing posts, commenting or live conversations.

## Data boundary
All profile and checklist behaviour is local to the browser. No information is sent to a server, verified by an institution or synchronised across devices. This is a prototype flow, not a production account lifecycle.
