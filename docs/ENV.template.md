# Environment Configuration Template

## Current status
The current PixelConnect implementation is a static HTML/CSS homepage. It does not require environment variables, API keys or a server-side configuration file.

## Future configuration
If a backend, authentication provider or external API is introduced, document required variables here using placeholder values only.

Example template for a future service (not currently used):
```env
# Example only — no application code currently reads these variables.
PUBLIC_APP_NAME=PixelConnect
API_BASE_URL=https://example.invalid
```

Never commit real passwords, access tokens, private keys, database credentials or production secrets. Keep local secrets outside version control and configure deployment secrets through the hosting provider.

## Current configuration clarification
The public website currently runs as static HTML/CSS/JavaScript and requires no environment variables. There is no configured waitlist endpoint, authentication secret, database URL or external API key. The waitlist UI is frontend-only and does not collect or store addresses. When a real provider is selected, add only the required variable names and safe placeholders here; never commit live credentials.
