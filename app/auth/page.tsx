'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'

export default function AuthPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#FFF9F0] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-sm p-8">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">👩‍🍳</div>
          <h1
            className="text-3xl font-bold text-[#5C3D2E]"
            style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
          >
            Seller Login
          </h1>
          <p className="text-sm text-gray-400 mt-1">Access your dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#5C3D2E] mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full border-2 border-[#FFD93D] rounded-2xl px-4 py-2.5 outline-none focus:border-[#FF6B6B] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#5C3D2E] mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full border-2 border-[#FFD93D] rounded-2xl px-4 py-2.5 outline-none focus:border-[#FF6B6B] transition-colors"
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#FF6B6B] text-white font-bold py-3 rounded-full text-lg hover:bg-[#ff5252] transition-colors disabled:opacity-50"
            style={{ fontFamily: 'var(--font-fredoka), sans-serif' }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
