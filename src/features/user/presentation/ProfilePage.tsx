import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useUserStore } from './useUserStore'
import { useAuthStore } from '../../auth/presentation/useAuthStore'

export function ProfilePage() {
  const { profile, preferences, fetchProfile, fetchPreferences, updateProfile, updatePreferences, isLoading } = useUserStore()
  const { logout } = useAuthStore()

  const [email, setEmail] = useState('')
  const [prompt, setPrompt] = useState('')
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')

  useEffect(() => {
    void fetchProfile()
    void fetchPreferences()
  }, [fetchProfile, fetchPreferences])

  useEffect(() => { if (profile) setEmail(profile.email) }, [profile])
  useEffect(() => {
    if (preferences) {
      setPrompt(preferences.character_prompt)
      setTheme(preferences.theme)
    }
  }, [preferences])

  const saveProfile = async () => {
    try {
      await updateProfile({ email })
      toast.success('Profile updated!')
    } catch { toast.error('Failed to update') }
  }

  const savePrefs = async () => {
    try {
      await updatePreferences({ theme, character_prompt: prompt })
      toast.success('Preferences saved!')
    } catch { toast.error('Failed to save') }
  }

  return (
    <div className="min-h-screen bg-navy-950 px-4 pt-20 pb-10">
      {/* Back link */}
      <div className="mx-auto max-w-2xl mb-6">
        <Link to="/" className="inline-flex items-center gap-1.5 font-body text-sm text-slate-500 hover:text-white transition">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Back to chat
        </Link>
      </div>

      <div className="mx-auto max-w-2xl space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-2xl font-bold text-white"
        >
          Account Settings
        </motion.h1>

        {/* Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-white/10 bg-navy-900 p-6"
        >
          <h2 className="mb-4 font-display text-base font-semibold text-white">Profile</h2>
          <div className="mb-4">
            <label className="mb-1.5 block font-body text-xs font-medium uppercase tracking-wider text-slate-500">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-navy-800 px-4 py-2.5 font-body text-sm text-white outline-none transition focus:border-electric-500"
            />
          </div>
          {profile?.created_at && (
            <p className="mb-4 font-body text-xs text-slate-600">
              Member since {new Date(profile.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}
            </p>
          )}
          <button
            onClick={saveProfile}
            disabled={isLoading}
            className="rounded-xl bg-electric-600 px-5 py-2.5 font-body text-sm font-medium text-white transition hover:bg-electric-500 disabled:opacity-50"
          >
            Save profile
          </button>
        </motion.div>

        {/* Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-white/10 bg-navy-900 p-6"
        >
          <h2 className="mb-4 font-display text-base font-semibold text-white">Preferences</h2>

          <div className="mb-4">
            <label className="mb-2 block font-body text-xs font-medium uppercase tracking-wider text-slate-500">Theme</label>
            <div className="flex gap-2">
              {(['dark', 'light'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`flex-1 rounded-xl border py-2.5 font-body text-sm capitalize transition ${
                    theme === t ? 'border-electric-500 bg-electric-600/20 text-electric-400' : 'border-white/10 text-slate-500 hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block font-body text-xs font-medium uppercase tracking-wider text-slate-500">AI Character Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              placeholder="e.g. You are a friendly CA specializing in Indian taxation…"
              className="w-full resize-none rounded-xl border border-white/10 bg-navy-800 px-4 py-3 font-body text-sm text-white placeholder-slate-600 outline-none transition focus:border-electric-500"
            />
          </div>

          <button
            onClick={savePrefs}
            disabled={isLoading}
            className="rounded-xl bg-violet-600 px-5 py-2.5 font-body text-sm font-medium text-white transition hover:bg-violet-500 disabled:opacity-50"
          >
            Save preferences
          </button>
        </motion.div>

        {/* Danger zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6"
        >
          <h2 className="mb-3 font-display text-base font-semibold text-red-400">Sign out</h2>
          <p className="mb-4 font-body text-sm text-slate-500">You'll be redirected to the chat page.</p>
          <button
            onClick={() => { logout(); window.location.href = '/' }}
            className="rounded-xl border border-red-500/30 px-5 py-2.5 font-body text-sm text-red-400 transition hover:bg-red-500/10"
          >
            Sign out
          </button>
        </motion.div>
      </div>
    </div>
  )
}
