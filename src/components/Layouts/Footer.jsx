import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <footer className="bg-gradient-to-r from-[#62cff4] via-white to-[#62cff4] text-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white">ResinArt<span className='text-red-500'> By Abdullah</span></h3>
            <p className="mt-3 text-sm text-slate-700">Handcrafted resin art and unique home decor made with care. Quality products and fast delivery.</p>
            <div className="mt-4 flex space-x-3">
              <a href="#" aria-label="twitter" className="hover:opacity-90">
                <svg className="w-6 h-6 text-slate-800" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 7.5c-.6.3-1.2.5-1.9.6.7-.4 1.2-1.1 1.5-1.8-.7.4-1.5.7-2.3.9C15.9 6 15 5.5 14 5.5c-1.7 0-3 1.4-3 3 0 .2 0 .4.1.6C8.2 9 6 7.7 4.5 5.9c-.3.6-.5 1.2-.5 1.9 0 1.3.6 2.4 1.6 3-.5 0-1-.2-1.5-.4v.1c0 1.8 1.3 3.3 3 3.6-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.2 3 2.2C9.6 17 8 17.6 6.2 17.6c-.3 0-.6 0-.9-.1 1.4.9 3 1.5 4.8 1.5 5.7 0 8.8-4.7 8.8-8.8v-.4c.6-.5 1.1-1.1 1.5-1.8-.6.3-1.3.5-2 .6z"/></svg>
              </a>
              <a href="#" aria-label="instagram" className="hover:opacity-90">
                <svg className="w-6 h-6 text-slate-800" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.1A3.9 3.9 0 1 0 15.9 12 3.9 3.9 0 0 0 12 8.1zM18.4 6.2a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1z"/></svg>
              </a>
              <a href="#" aria-label="facebook" className="hover:opacity-90">
                <svg className="w-6 h-6 text-slate-800" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2.2V12h2.2V9.4c0-2.2 1.3-3.4 3.3-3.4.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.2l-.4 2.9h-1.8v7A10 10 0 0 0 22 12z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/" className="hover:underline">Home</Link></li>
              <li><Link to="/shop" className="hover:underline">Shop</Link></li>
              <li><Link to="/deals" className="hover:underline">Deals</Link></li>
              <li><Link to="/about" className="hover:underline">About Us</Link></li>
              <li><Link to="/contact" className="hover:underline">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">Support</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Help Center</a></li>
              <li><a href="#" className="hover:underline">Shipping & Returns</a></li>
              <li><a href="#" className="hover:underline">Terms of Service</a></li>
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">Newsletter</h4>
            <p className="mt-2 text-sm">Get updates about new products and deals.</p>
            <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2">
              <label htmlFor="footer-email" className="sr-only">Email</label>
              <input id="footer-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" />
              <button type="submit" className="rounded-md bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:opacity-95">Subscribe</button>
            </form>
            {submitted && <p className="mt-2 text-sm text-green-700">Thanks — check your inbox!</p>}
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-sm text-slate-700 flex flex-col md:flex-row items-center justify-between">
          <p>© {new Date().getFullYear()} [ResinArt By Abdullah. All rights reserved.</p>
         
        </div>
      </div>
    </footer>
  )
}

export default Footer
