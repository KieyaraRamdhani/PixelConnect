# Environment Configuration

## Current status
The current Pixel Connect prototype is a static HTML/CSS/vanilla JavaScript website. It does not require environment variables, API keys or a local `.env` file.

## Browser-local data
The sign-up demo stores profile fields in browser `localStorage`; it does not store passwords or transmit data to a server. The dashboard stores checklist completion state locally. These values are specific to the current browser profile and are not secure production storage.

## Future server configuration
If a backend is introduced, document required environment variable names here without committing actual secrets. Store credentials in the hosting provider's secret manager or an ignored local environment file. Never place API keys, database passwords, signing secrets or private credentials in frontend JavaScript or public repository files.

## Example future placeholders
```env
# Illustrative placeholders only — no backend is currently configured.
# API_BASE_URL=
# AUTH_PROVIDER_CLIENT_ID=
```

Do not add real values to this template. Define the authentication, database and deployment providers before introducing configuration.
