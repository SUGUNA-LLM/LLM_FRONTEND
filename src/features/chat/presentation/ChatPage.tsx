import { useState, useRef, useEffect, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { useChatStore } from './useChatStore'
import { useAuthStore } from '../../auth/presentation/useAuthStore'
import type { ChatMessage } from '../domain/chat.types'
import { ChatSidebar } from './chatSidebar'
// ─── Sub-components ──────────────────────────────────────

function Navbar() {
  const { isAuthenticated, logout } = useAuthStore()
  

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-navy-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric-600 shadow-md shadow-electric-600/40">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}>
              <path d="M9 7H6a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 15l6.5-6.5M14 7h3v3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="font-display text-base font-bold text-white">TaxAssist AI</span>
        </Link>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                className="rounded-lg px-3 py-1.5 font-body text-sm text-slate-400 transition hover:text-white"
              >
                Profile
              </Link>
              <button
                onClick={logout}
                className="rounded-lg border border-white/10 px-3 py-1.5 font-body text-sm text-slate-400 transition hover:border-white/20 hover:text-white"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-3 py-1.5 font-body text-sm text-slate-400 transition hover:text-white"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-electric-600 px-3 py-1.5 font-body text-sm font-medium text-white shadow-md shadow-electric-600/30 transition hover:bg-electric-500"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

function MetadataBar({ metadata }: { metadata: ChatMessage['metadata'] }) {
  if (!metadata) return null
  return (
    <div className="mt-1.5 flex items-center gap-3 px-1">
      <span className="flex items-center gap-1 font-mono text-xs text-slate-600">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" strokeLinecap="round" />
        </svg>
        {metadata.latency_ms}ms
      </span>
      <span className="font-mono text-xs text-slate-600">{metadata.model}</span>
      <span className="font-mono text-xs text-slate-600">{metadata.tokens_used} tokens</span>
    </div>
  )
}

// function MessageBubble({ msg }: { msg: ChatMessage }) {
//   const isUser = msg.role === 'user'
  
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.3 }}
//       className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
//     >
//       {/* Avatar */}
//       <div
//         className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
//           isUser ? 'bg-violet-600/30 text-violet-300' : 'bg-electric-600/20 text-electric-400'
//         }`}
//       >
//         {isUser ? 'U' : 'AI'}
//       </div>

//       {/* Bubble + metadata */}
//       <div className={`flex max-w-[78%] flex-col ${isUser ? 'items-end' : 'items-start'}`}>
//         <div
//           className={`rounded-2xl px-4 py-3 font-body text-sm leading-relaxed ${
//             isUser
//               ? 'rounded-tr-sm bg-electric-600 text-white'
//               : 'rounded-tl-sm border border-white/8 bg-navy-800 text-slate-200'
//           }`}
//           style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
//         >
//           {msg.content}
//         </div>
//         {!isUser && <MetadataBar metadata={msg.metadata} />}
//       </div>
//     </motion.div>
//   )
// }

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const { reactToMessage } = useChatStore()
  const isUser = msg.role === 'user'

  const REACTION_EMOJIS = ['👍', '❤️', '😂', '😮', '😢', '🙏']

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      <div
        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
          isUser
            ? 'bg-violet-600/30 text-violet-300'
            : 'bg-electric-600/20 text-electric-400'
        }`}
      >
        {isUser ? 'U' : 'AI'}
      </div>

      <div className={`flex max-w-[78%] flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Message Bubble */}
        <div
          className={`rounded-2xl px-4 py-3 font-body text-sm leading-relaxed ${
            isUser
              ? 'rounded-tr-sm bg-electric-600 text-white'
              : 'rounded-tl-sm border border-white/8 bg-navy-800 text-slate-200'
          }`}
          style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
        >
          {msg.content}
        </div>

        {/* 🔥 Reaction Section (Assistant only) */}
        {!isUser && (
          <div className="mt-2 flex items-center gap-2">
            {/* Show selected reaction */}
            {/* {msg.reaction && (
              <span className="text-lg">{msg.reaction}</span>
            )} */}
            {msg.reaction && msg.reaction !== "no_react" && (
  <span className="text-lg">{msg.reaction}</span>
)}

            {/* Emoji buttons */}
            <div className="flex gap-1 opacity-70 hover:opacity-100 transition">
              {REACTION_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => reactToMessage(msg.id, emoji)}
                  className="text-xs hover:scale-125 transition"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        )}

        {!isUser && <MetadataBar metadata={msg.metadata} />}
      </div>
    </motion.div>
  )
}

function TypingDots() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex items-center gap-3"
    >
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-electric-600/20 text-xs font-bold text-electric-400">
        AI
      </div>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-white/8 bg-navy-800 px-4 py-3">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block h-1.5 w-1.5 rounded-full bg-electric-400"
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </motion.div>
  )
}

const SUGGESTIONS = [
  'What deductions can I claim as a freelancer?',
  'Explain Section 80C investment limits for FY24',
  'How is LTCG tax calculated on mutual funds?',
  'What are GST filing deadlines this quarter?',
  'Calculate HRA exemption for ₹60,000 rent',
  'Difference between old and new tax regime',
]

// ─── Main ChatPage ────────────────────────────────────────

export function ChatPage() {
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const { newChat, loadHistory } = useChatStore()
  const { messages, isLoading, sessionId, sendMessage, clearSession, error, clearError } = useChatStore()
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])
   
  useEffect(() => {
  loadHistory()
}, [])
  useEffect(() => {
    if (error) {
      toast.error(error)
      clearError()
    }
  }, [error, clearError])

  const handleSend = async () => {
    const q = input.trim()
    if (!q || isLoading) return
    setInput('')
    // Auto-resize textarea back
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
    await sendMessage(q, isAuthenticated)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void handleSend()
    }
  }

  const handleInput = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`
  }

  const isEmpty = messages.length === 0

  return (
   
    <div className="flex h-screen bg-navy-950 overflow-hidden">

    {/* ================= LEFT SIDEBAR ================= */}
    <div className="w-64 shrink-0 border-r border-white/5 bg-navy-900">
      <div className="h-full overflow-y-auto">
        <ChatSidebar />
      </div>
    </div>

    {/* ================= RIGHT CONTENT ================= */}
    <div className="flex flex-1 flex-col">

      {/* Navbar */}
      <Navbar />

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto pt-16 pb-36">
        {isEmpty ? (
          /* Empty state */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex h-full flex-col items-center justify-center px-4 pb-8"
          >
            {/* Hero glow */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-600/5 blur-[120px]" />
            </div>

            <div className="relative z-10 text-center">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-electric-600/20 shadow-xl shadow-electric-600/20"
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth={1.5}>
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>

              <h1 className="mb-3 font-display text-3xl font-bold text-white md:text-4xl">
                Your AI Tax Advisor
              </h1>
              <p className="mx-auto mb-2 max-w-sm font-body text-slate-400">
                Ask anything about taxes, deductions, filings, and compliance — free, no login required.
              </p>

              {!isAuthenticated && (
                <p className="mb-8 font-body text-xs text-slate-600">
                  <Link to="/register" className="text-electric-500 hover:text-electric-400">
                    Create a free account
                  </Link>{' '}
                  to save your chat history
                </p>
              )}

              {/* Suggestion pills */}
              <div className="grid max-w-2xl grid-cols-1 gap-2 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <motion.button
                    key={s}
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setInput(s)}
                    className="rounded-xl border border-white/8 bg-navy-800/60 px-4 py-3 text-left font-body text-xs text-slate-400 transition hover:border-electric-500/30 hover:bg-navy-800 hover:text-white"
                  >
                    {s}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          /* Messages */
          <div className="mx-auto max-w-3xl space-y-5 px-4 pt-4">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <MessageBubble key={msg.id} msg={msg} />
              ))}
              {isLoading && <TypingDots key="typing" />}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Fixed bottom input */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-white/5 bg-navy-950/95 px-4 py-4 backdrop-blur-xl">
        <div className="mx-auto max-w-3xl">
          {/* Session info bar */}
          {messages.length > 0 && (
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${isAuthenticated ? 'bg-green-400' : 'bg-yellow-400'}`}
                />
                <span className="font-mono text-xs text-slate-600">
                  {isAuthenticated ? `Session: ${sessionId?.slice(0, 10) ?? '…'}…` : 'Temporary session — '}
                  {!isAuthenticated && (
                    <Link to="/login" className="text-electric-500 hover:text-electric-400">
                      sign in to save
                    </Link>
                  )}
                </span>
              </div>
              <button
                onClick={() => newChat(isAuthenticated)}
                className="font-body text-xs text-slate-600 transition hover:text-slate-400"
              >
                New chat ↺
              </button>
            </div>
          )}

          {/* Input box */}
          <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-navy-800/90 px-4 py-3 shadow-xl transition-all focus-within:border-electric-500/40 focus-within:shadow-electric-600/10">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onInput={handleInput}
              rows={1}
              placeholder="Ask about tax deductions, GST, ITR, compliance…"
              className="max-h-32 flex-1 resize-none bg-transparent font-body text-sm text-white placeholder-slate-600 outline-none"
            />
            <motion.button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-electric-600 text-white shadow-lg shadow-electric-600/30 transition hover:bg-electric-500 disabled:opacity-30"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.button>
          </div>

          <p className="mt-1.5 text-center font-body text-xs text-slate-700">
            Enter to send · Shift+Enter for new line
          </p>
        </div>
      </div>
    </div>
    </div>
  
  )
}
