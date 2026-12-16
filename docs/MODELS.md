# Data Models

## Current status
I have not connected Pixel Connect to a database or API. This document describes the browser data used by the prototype and the entities I may need if I build a shared platform later.

## Local demo profile
The registration form currently collects:

| Field | Purpose |
|---|---|
| `fullName` | Student display name |
| `email` | Email entered by the visitor; it is not verified |
| `campus` | Selected campus or study mode |
| `studyArea` | Field of study |
| `studyYear` | Selected year of study |
| `interests` | Interest labels |
| `bio` | Short profile introduction |
| `createdAt` | Local profile creation timestamp |

The form validates a password, but the password is not included in the saved profile object.

## Local feed post
A feed post currently contains:
- `id` — local post identifier.
- `title` — post headline.
- `body` — post content.
- `category` — selected topic.
- `author` — display name used in the local demo.
- `createdAt` — post creation date.
- `likes` and `liked` — local reaction count and current demo reaction state.
- `comments` — array of local comments.
- `sample` — identifies starter/example posts.

A comment contains a local ID, author display name and comment body.

## Dashboard checklist
Checklist completion is stored in the browser. It is not connected to a student account or synchronised across devices.

## Possible future models
If I move towards a shared platform, I may need:
- **Student:** server-generated ID, verified institutional identity, display name, programme and profile preferences.
- **Post:** ID, author reference, content, creation time, visibility and moderation status.
- **Comment:** ID, post reference, author reference, content and creation time.
- **Reaction:** user reference, post reference, reaction type and creation time.

## Before implementing a database
I will need to define authentication, permissions, verification, consent, moderation, data retention, export and account deletion. I should only collect information the platform genuinely needs, and I should not use real student data in mockups without permission.
