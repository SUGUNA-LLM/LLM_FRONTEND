import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuthStore } from './useAuthStore'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login, isLoading } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      await login({ email, password })
      toast.success('Welcome back!')
      navigate('/')
    } catch {
      toast.error('Invalid email or password')
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-950">
      {/* Glow blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-600/10 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-violet-600/10 blur-[80px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-md px-4"
      >
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-electric-600 shadow-lg shadow-electric-600/40">
              <svg className="h-4.5 w-4.5 text-white" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="M9 7H6a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 15l6.5-6.5M14 7h3v3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="font-display text-lg font-bold text-white">TaxAssist AI</span>
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
          <h1 className="mb-1 font-display text-2xl font-bold text-white">Sign in</h1>
          <p className="mb-6 font-body text-sm text-slate-400">
            Or{' '}
            <Link to="/" className="text-electric-400 hover:text-electric-300">
              continue as guest →
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block font-body text-xs font-medium uppercase tracking-wider text-slate-500">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@company.com"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-body text-sm text-white placeholder-slate-600 outline-none transition focus:border-electric-500 focus:ring-1 focus:ring-electric-500/40"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-body text-xs font-medium uppercase tracking-wider text-slate-500">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-body text-sm text-white placeholder-slate-600 outline-none transition focus:border-electric-500 focus:ring-1 focus:ring-electric-500/40"
              />
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="mt-2 w-full rounded-xl bg-electric-600 px-4 py-3 font-display font-semibold text-white shadow-lg shadow-electric-600/30 transition hover:bg-electric-500 disabled:opacity-50"
            >
              {isLoading ? 'Signing in…' : 'Sign in →'}
            </motion.button>
          </form>

          <p className="mt-5 text-center font-body text-sm text-slate-500">
            No account?{' '}
            <Link to="/register" className="text-electric-400 hover:text-electric-300">
              Register here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
