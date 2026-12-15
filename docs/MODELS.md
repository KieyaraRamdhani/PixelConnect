# Conceptual Data Models

## Status
These are conceptual models for a future shared platform. The current prototype stores only a limited set of demo profile fields in browser local storage; it has no database schema or API.

## Local demo profile
The registration form currently collects:
- `fullName` — display name.
- `email` — student email entered by the visitor; it is not verified.
- `campus` — selected campus or study mode.
- `studyArea` — field of study.
- `studyYear` — selected year of study.
- `interests` — comma-separated interest labels.
- `bio` — short profile introduction.
- `createdAt` — local creation timestamp.

The password is validated for the form experience but is not included in the saved profile object.

## Future Student entity
A production Student model may require a server-generated ID, verified institutional identity, display name, programme, profile preferences and timestamps. Define access permissions and minimum necessary data before implementation.

## Future Post entity
A future Post may include a unique ID, author reference, content, creation timestamp, visibility and moderation status.

## Future Engagement entity
A future engagement record may represent an approved interaction such as a comment or reaction.

## Design considerations
Before implementing shared models, define authentication, authorisation, verification, consent, moderation, retention, export and account deletion. Do not use real student data in mockups without appropriate permission.
