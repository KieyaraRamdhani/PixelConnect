# Conceptual Data Models

## Status
The following are proposed conceptual entities based on the product description. They are not implemented in code, and no database schema currently exists.

## Student
Possible fields:
- `studentId` — institution-issued identifier or internal record ID.
- `displayName` — name shown to other permitted users.
- `institutionEmail` — verified institutional email, if this becomes the chosen verification method.
- `programme` — optional academic programme information.
- `profileImageUrl` — optional profile image reference.
- `createdAt` — account creation timestamp.

## Post
Possible fields:
- `postId` — unique post identifier.
- `authorId` — reference to the student who created the post.
- `content` — post text.
- `createdAt` — creation timestamp.
- `visibility` — access level, to be defined by product policy.

## Engagement
A future engagement record may link a student to a post and represent an approved interaction such as a comment or reaction.

## Design considerations
Before implementing these models, define identity verification, permissions, moderation, deletion, retention and privacy requirements. Avoid collecting sensitive student information unless it is necessary and properly protected.
