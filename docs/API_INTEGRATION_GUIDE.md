# API Integration Guide

This document explains how the frontend communicates with the FastAPI backend and outlines common pitfalls (CORS, token lifecycle, error handling).

## Base URL

- The frontend uses a centralized Axios instance (`core/http/httpClient.ts`).
- Base URL is set from `import.meta.env.VITE_API_BASE_URL` or defaults to `http://127.0.0.1:8001`.

## Proxy and CORS

During development the Vite dev server proxies calls to the backend so that requests appear to originate from the same origin.  This proxy is configured in `vite.config.ts`:

```ts
server: {
  proxy: {
    '/api': { target: apiUrl, changeOrigin: true, secure: false },
    '/chat': { target: apiUrl, changeOrigin: true, secure: false },
  },
},
```

The proxy eliminates CORS errors while working locally.  For production deployments the backend **must** include appropriate CORS headers.  Example FastAPI configuration:

```py
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend-domain.com", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

If you see `net::ERR_FAILED` or `CORS` related messages in the browser console, first ensure the origin is allowed and that the request path matches the proxy or API base URL.

## Chat Endpoint

The frontend talks to two possible chat endpoints depending on backend version:

- `/chat` – simplified RAG pipeline, accepts `{ question, session_id?, language? }`.
- `/api/user/chat` – legacy authenticated path, same payload with additional `is_temporary` flag.

The repository layer (`ChatApiRepository`) maps the internal `ChatRequest` to the correct shape and always sends to `/chat` by default (the dev proxy rewrites it to the actual backend URL).

## Token Lifecycle

1. Login returns `{ access_token, token_type }`.
2. Token stored in `localStorage` under key `taxassist_token`.
3. Axios request interceptor attaches `Authorization: Bearer <token>`.
4. Response interceptor detects `401` and clears storage; protected pages trigger a redirect to `/login`.

Extend or override behavior in `core/http/httpClient.ts`.

## Adding New Features

- Add domain models and repository interfaces within `features/<feature>/domain`.
- Implement use cases in `features/<feature>/application`.
- Write a network repository in `features/<feature>/infrastructure` that uses `httpClient`.
- Hooks or stores in `features/<feature>/presentation` consume use cases.
- Update docs with any special endpoint flows or required headers.

---

Keeping interaction logic outside of components ensures maintainability and makes unit testing simple.