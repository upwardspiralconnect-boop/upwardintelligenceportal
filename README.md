# Upward Intelligence portal

React and Vite customer portal for the Upward Intelligence FastAPI service.
The browser calls its own origin. Vite locally and Vercel in production
forward the four authentication endpoints to FastAPI.

| Request | Purpose |
| --- | --- |
| `POST /api/v1/auth/register` | Create a business and its administrator, then sign in |
| `POST /api/v1/auth/login` | Authenticate an existing user |
| `GET /api/v1/auth/me` | Confirm the session, profile, role and enabled assistants |
| `POST /api/v1/auth/logout` | Revoke the session and expire the cookie |

FastAPI owns the HttpOnly `upward_session` cookie scoped to `/api/v1`. The portal
does not store account records, passwords, or tokens in browser storage.
Users who registered only in a previous browser-local version must register
with FastAPI. Existing browser records are ignored.

## Run locally

1. Install Node.js 22.12 or newer and run `npm ci`.
2. Start the FastAPI backend with PostgreSQL configured. Its default local URL
   is `http://localhost:8000`. Set `VITE_API_BASE_URL` in `.env.local` to
   override the default in `.env.example`. Include the `/api/v1` suffix.
3. Run `npm run dev` and open `http://localhost:5173`. FastAPI must allow this
   exact origin in `PORTAL_ORIGINS`. For `npm run preview`, allow the preview
   origin as well (normally `http://localhost:4173`).

## Deployment

- Set `VITE_API_BASE_URL` in each Vercel environment before building. Use the
  deployed backend URL such as `https://api.example.com/api/v1`. Never put API
  keys or credentials into Vite settings. The deployment configuration rejects
  missing or insecure upstream URLs.
- On FastAPI, configure the Aurora connection and IAM access, set
  `COOKIE_SECURE=true` and set `PORTAL_ORIGINS` to the exact public portal
  origin, such as `https://portal.example.com`. For multiple trusted origins use
  a comma-separated list without trailing slashes. Keep previews on a separate
  backend and database.
- On hosts other than Vercel, proxy the four paths above before applying the
  SPA fallback. Preserve the original Origin, Cookie and Set-Cookie headers.
  Disable caching for these routes and serve the portal over HTTPS.
- The Knowledge Assistant page shows access from the user's profile.
  FastAPI currently provides no tenant-scoped endpoint for saving assistant
  settings. The browser never sends the separate AI service's API key.

## Embed the Knowledge Assistant

1. Sign in to the production portal. Open **Dashboard → Knowledge Assistant → Website chat**.
2. Enter the public assistant name, welcome message and up to 20 question and
   answer pairs. Check the preview with a typed question and an unrelated one.
3. Choose **Copy embed code**. Paste the entire script once before `</body>`
   in the client's shared template or site-wide custom footer HTML. Publish
   the site. For a single page, place it on that page only.
4. Open the client site in a private window and try the bottom-right chat
   button. Check both the suggested questions and text entry.

For a quick test without a portal account, this loads the sample account FAQ.

```html
<script async src="https://upwardintelligence.dev/widget.js"></script>
```

The dashboard adds a `data-chat` attribute with the business's public FAQ.
Keep that attribute intact. Never put credentials or private documents in it.
Copying saves a draft in the current browser when storage is available.
Keep a copy of the site snippet and replace it to publish edits. Other devices
do not receive the draft. A site that blocks external scripts or frames must
allow the portal origin for the script and frame.

The launcher loads `widget.html` on first open. This separate Vite entry runs
without portal authentication. The chat matches questions locally against the
installed FAQ, suggests questions when unsure, and holds the last 50 exchanges
in memory until reset or page reload. No chat history is sent to the backend.
Uploaded documents and the AI service are not connected to this widget.

Run `node --experimental-strip-types --test tests/chat.test.mjs` to check
matching, configuration validation and snippet escaping.

## Release checks

Run `npm run lint` and `npm run build`. In a staging environment, register an
account, reload the dashboard, open a second tab, then sign out. Both tabs
should return to sign-in and `GET /api/v1/auth/me` should return 401.
Sign in again and verify the business name. A failed session check should
show a retry option without exposing protected content.
