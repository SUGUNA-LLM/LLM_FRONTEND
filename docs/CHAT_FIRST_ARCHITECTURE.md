# Chat-First Architecture

## Overview

TaxAssist AI uses a **chat-first, auth-optional** model. The chat page is publicly accessible at `/` with no login required. Authentication unlocks persistent sessions.

---

## App Modes

### 1. Public Mode (No Login)

```
User visits /
  → ChatPage renders immediately
  → useChatStore.sendMessage(query, isAuthenticated=false)
  → POST /api/chat { query, session_id: null, is_temporary: true }
  ← { response, session_id, metadata }
  → session_id stored in Zustand (in-memory only)
  → Next messages reuse session_id (same conversation)
  → Session lost on page refresh
```

**No JWT needed** — httpClient sends the request without Authorization header.

### 2. Authenticated Mode (After Login/Register)

```
User logs in → JWT stored in localStorage
  → httpClient interceptor attaches Authorization: Bearer <token>
  → useChatStore.sendMessage(query, isAuthenticated=true)
  → POST /api/chat { query, session_id, is_temporary: false }
  ← { response, session_id, metadata }
  → Session persisted server-side
  → Chat history survives page refresh (if backend supports retrieval)
```

---

## Route Structure

| Route | Auth Required | Description |
|-------|--------------|-------------|
| `/` | ❌ No | Chat page — public homepage |
| `/login` | ❌ No | Login form |
| `/register` | ❌ No | Registration form |
| `/profile` | ✅ Yes | User profile & preferences |

---

## Token Lifecycle

```
POST /api/auth/login or /api/auth/register
  ← { access_token, token_type: "bearer" }
  → localStorage.setItem('taxassist_token', access_token)

Every request:
  → httpClient interceptor reads localStorage
  → Attaches: Authorization: Bearer <token>

401 received on PROTECTED route (/profile):
  → localStorage.removeItem('taxassist_token')
  → redirect to /login

401 received on PUBLIC route (chat):
  → Token cleared but NO redirect (chat still works)
```

---

## Session Upgrade Path

When an anonymous user logs in during an active chat session:

1. `sessionId` in `useChatStore` is already set from the temporary session
2. After login, `isAuthenticated` becomes `true`
3. Next message sends `{ session_id: existingId, is_temporary: false }`
4. Backend can optionally "adopt" the temporary session into the user's account
5. Future messages persist normally

---

## Zustand Stores

### `useChatStore`
```typescript
{
  messages: ChatMessage[]
  sessionId: string | null      // null until first response
  isLoading: boolean
  error: string | null
  sendMessage(query, isAuthenticated): Promise<void>
  clearSession(): void
}
```

### `useAuthStore`
```typescript
{
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login(credentials): Promise<void>
  register(credentials): Promise<void>
  logout(): void
}
```

---

## Clean Architecture Dependency Flow

```
ChatPage (Presentation)
  → useChatStore (Presentation/State)
    → SendMessageUseCase (Application)
      → ChatApiRepository (Infrastructure)
        → httpClient (Core)
          → POST /api/chat
```

**Rule:** No HTTP calls in React components. Ever.

---

## Error Handling

| Error | Behavior |
|-------|---------|
| Network failure | Toast + store error state |
| 401 on chat | Token cleared, chat continues |
| 401 on profile | Redirect to /login |
| Validation error | Toast message |
| Unknown error | ErrorBoundary catches + UI |
