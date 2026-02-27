import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuthStore } from './useAuthStore'

export function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const { register, isLoading } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (password !== confirm) {
      toast.error('Passwords do not match')
      return
    }
    if (password.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }
    try {
      await register({ email, password })
      toast.success('Account created! Welcome aboard.')
      navigate('/')
    } catch {
      toast.error('Registration failed. Try a different email.')
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/3 top-1/4 h-80 w-80 rounded-full bg-violet-600/10 blur-[100px]" />
        <div className="absolute bottom-1/3 right-1/4 h-64 w-64 rounded-full bg-electric-600/10 blur-[80px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-md px-4"
      >
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-electric-600 shadow-lg shadow-electric-600/40">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}>
                <path d="M9 7H6a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 15l6.5-6.5M14 7h3v3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="font-display text-lg font-bold text-white">TaxAssist AI</span>
          </Link>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
          <h1 className="mb-1 font-display text-2xl font-bold text-white">Create account</h1>
          <p className="mb-6 font-body text-sm text-slate-400">
            Or{' '}
            <Link to="/" className="text-electric-400 hover:text-electric-300">
              try without signing up →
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
                placeholder="Min 8 characters"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-body text-sm text-white placeholder-slate-600 outline-none transition focus:border-electric-500 focus:ring-1 focus:ring-electric-500/40"
              />
            </div>

            {/* <div>
              <label className="mb-1.5 block font-body text-xs font-medium uppercase tracking-wider text-slate-500">
                Confirm password
              </label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                placeholder="Repeat password"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-body text-sm text-white placeholder-slate-600 outline-none transition focus:border-electric-500 focus:ring-1 focus:ring-electric-500/40"
              />
            </div> */}

            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="mt-2 w-full rounded-xl bg-violet-600 px-4 py-3 font-display font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:bg-violet-500 disabled:opacity-50"
            >
              {isLoading ? 'Creating account…' : 'Create account →'}
            </motion.button>
          </form>

          <p className="mt-5 text-center font-body text-sm text-slate-500">
            Have an account?{' '}
            <Link to="/login" className="text-electric-400 hover:text-electric-300">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
