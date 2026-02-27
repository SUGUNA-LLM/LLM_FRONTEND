import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { ErrorBoundary } from './shared/components/ErrorBoundary'
import { ProtectedRoute } from './shared/components/ProtectedRoute'
import { ChatPage } from './features/chat/presentation/ChatPage'
import { LoginPage } from './features/auth/presentation/LoginPage'
import { RegisterPage } from './features/auth/presentation/RegisterPage'
import { ProfilePage } from './features/user/presentation/ProfilePage'

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          {/* Chat is the public homepage — no auth required */}
          <Route path="/" element={<ChatPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Only /profile is protected */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Fallback to chat */}
          <Route path="*" element={<ChatPage />} />
        </Routes>
      </BrowserRouter>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1E293B',
            color: '#F1F5F9',
            border: '1px solid rgba(255,255,255,0.08)',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '14px',
            borderRadius: '12px',
          },
          success: { iconTheme: { primary: '#3B82F6', secondary: '#fff' } },
          error: { iconTheme: { primary: '#EF4444', secondary: '#fff' } },
        }}
      />
    </ErrorBoundary>
  )
}
