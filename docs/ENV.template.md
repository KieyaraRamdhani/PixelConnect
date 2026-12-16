# Environment Configuration

## Current setup
I do not need environment variables, API keys or a `.env` file to run the current Pixel Connect prototype. It is a static HTML, CSS and vanilla JavaScript website.

## Data stored in the browser
The sign-up demo saves profile fields in browser `localStorage`. It does not save the password or send the information to a server. The Feed stores local demo posts and comments, and the Dashboard stores checklist completion. These values belong to the current browser profile and are not secure production storage.

## If I add a backend later
I will document the names and purpose of required environment variables here, but I will never commit real secrets. API keys, database passwords, signing secrets and private credentials must be stored in the hosting provider's secret manager or an ignored local environment file. Secrets must never be placed in frontend JavaScript or public repository files.

## Example placeholders
```env
# Example only. No backend is currently configured.
# API_BASE_URL=
# AUTH_PROVIDER_CLIENT_ID=
```

I will add actual configuration requirements only after choosing the backend, authentication and database providers.
