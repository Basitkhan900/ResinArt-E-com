import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const SignUp = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!name || !email || !password) {
      setError('Please fill all required fields')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      alert('Account created (demo)')
    }, 900)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
        <h2 className="text-2xl font-semibold text-stone-900 text-center">Create an account</h2>
        <p className="text-sm text-stone-600 text-center mt-2">Sign up to start shopping beautiful resin art.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && <div className="text-sm text-red-600">{error}</div>}
          <div>
            <label className="block text-sm text-stone-700 mb-1">Full name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300" placeholder="Your full name" />
          </div>

          <div>
            <label className="block text-sm text-stone-700 mb-1">Email address</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300" placeholder="you@example.com" />
          </div>

          <div>
            <label className="block text-sm text-stone-700 mb-1">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300" placeholder="Create a password" />
          </div>

          <div>
            <label className="block text-sm text-stone-700 mb-1">Confirm password</label>
            <input value={confirm} onChange={(e) => setConfirm(e.target.value)} type="password" className="w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300" placeholder="Repeat password" />
          </div>

          <button type="submit" disabled={loading} className="w-full rounded-full bg-stone-900 px-4 py-2 text-white font-semibold hover:opacity-95">
            {loading ? 'Creating...' : 'Create account'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-stone-600">Or sign up with</div>
        <div className="mt-4 flex gap-3 justify-center">
          <button className="rounded-md border px-4 py-2 bg-white">Google</button>
          <button className="rounded-md border px-4 py-2 bg-white">Facebook</button>
        </div>

        <p className="mt-6 text-center text-sm text-stone-700">Already have an account? <Link to="/signin" className="text-sky-600 hover:underline">Sign in</Link></p>
      </div>
    </motion.div>
  )
}

export default SignUp
