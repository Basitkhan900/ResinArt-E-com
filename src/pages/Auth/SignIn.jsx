import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../contexts/AuthContext'

const SignIn = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please fill email and password')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      login({ name: 'Ayesha Khan', email })
      navigate(from, { replace: true })
    }, 900)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
        <h2 className="text-2xl font-semibold text-stone-900 text-center">Welcome back</h2>
        <p className="text-sm text-stone-600 text-center mt-2">Sign in to continue to ResinArt By Abdullah</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && <div className="text-sm text-red-600">{error}</div>}
          <div>
            <label className="block text-sm text-stone-700 mb-1">Email address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300" placeholder="you@example.com" />
          </div>

          <div>
            <label className="block text-sm text-stone-700 mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300" placeholder="••••••••" />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4" />
              <span className="text-stone-600">Remember me</span>
            </label>
            <Link to="/" className="text-sky-600 hover:underline">Forgot password?</Link>
          </div>

          <button type="submit" disabled={loading} className="w-full rounded-full bg-stone-900 px-4 py-2 text-white font-semibold hover:opacity-95">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-stone-600">Or continue with</div>
        <div className="mt-4 flex gap-3 justify-center">
          <button className="rounded-md border px-4 py-2 bg-white">Google</button>
          <button className="rounded-md border px-4 py-2 bg-white">Facebook</button>
        </div>

        <p className="mt-6 text-center text-sm text-stone-700">Don't have an account? <Link to="/signup" className="text-sky-600 hover:underline">Sign up</Link></p>
      </div>
    </motion.div>
  )
}

export default SignIn
