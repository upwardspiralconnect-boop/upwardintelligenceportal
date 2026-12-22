// Keep FastAPI's host-only session cookie on the portal origin.
const base = process.env.VITE_API_BASE_URL
if (!base) throw new Error('Set VITE_API_BASE_URL to the deployed FastAPI URL ending in /api/v1.')

const api = new URL(base)
if (api.protocol !== 'https:' || api.username || api.password || api.search ||
    api.hash || api.pathname.replace(/\/$/, '') !== '/api/v1') {
  throw new Error('Expected an HTTPS FastAPI URL ending in /api/v1.')
}

export const config = {
  rewrites: [
    ...['register', 'login', 'me', 'logout'].map((action) => ({
      source: `/api/v1/auth/${action}`,
      destination: `${api.origin}/api/v1/auth/${action}`,
    })),
    { source: '/(.*)', destination: '/index.html' },
  ],
}
