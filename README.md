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

## Release checks

Run `npm run lint` and `npm run build`. In a staging environment, register an
account, reload the dashboard, open a second tab, then sign out. Both tabs
should return to sign-in and `GET /api/v1/auth/me` should return 401.
Sign in again and verify the business name. A failed session check should
show a retry option without exposing protected content.
