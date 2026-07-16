import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'
import logo from '../../assets/images/ResinLogo.png'
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { cartCount } = useCart()
  const { isLoggedIn, user, logout } = useAuth()

  return (
    <header className='fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm'>
      <div className='mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6'>
        <Link to='/' className='inline-flex items-center gap-3 text-white text-xl font-bold md:text-2xl'>
          {/* <img src={logo} alt='CRT logo' className='h-10 w-10 rounded-full object-cover border border-white/20 shadow-sm' /> */}
          <span>
            ResinArt<span className='text-red-500'> By Abdullah</span>
          </span>
        </Link>

        <nav className='hidden items-center gap-6 font-semibold text-white md:flex'>
          <Link to='/'>Home</Link>
          <Link to='/shop'>Shop</Link>
          <Link to='/about'>About</Link>
          <Link to='/contact'>Contact</Link>
          <Link to='/deals'>Deals</Link>
        </nav>

        <div className='hidden items-center gap-3 font-semibold text-white md:flex'>
          <Link to='/cart' aria-label='View cart' className='relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 transition hover:bg-white/20'>
            <span className='text-lg'>🛒</span>
            {cartCount > 0 && (
              <span className='absolute -right-2 -top-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-rose-500 px-2 text-xs font-bold text-white'>
                {cartCount}
              </span>
            )}
          </Link>
          {isLoggedIn ? (
            <>
              <Link to='/profile' className='inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sm text-white transition hover:bg-white/20'>
                {user?.name?.split(' ').map((part) => part[0]).join('') || 'U'}
              </Link>
              <button onClick={logout} className='rounded-full border border-white/30 bg-white/10 px-4 py-2 transition hover:bg-white/20'>Logout</button>
            </>
          ) : (
            <>
              <Link to='/signin' className='rounded-full border border-white/30 bg-white/10 px-4 py-2 transition hover:bg-white/20'>Sign In</Link>
              <Link to='/signup' className='rounded-full border border-white/30 bg-white/10 px-4 py-2 transition hover:bg-white/20'>Sign Up</Link>
            </>
          )}
        </div>

        <button
          type='button'
          className='inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white md:hidden'
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label='Toggle navigation menu'
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className='md:hidden border-t border-white/10 bg-black/50 px-4 py-4'>
          <nav className='flex flex-col gap-3 text-white font-semibold'>
            <Link to='/' onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to='/deals' onClick={() => setMenuOpen(false)}>Deals</Link>
            <Link to='/about' onClick={() => setMenuOpen(false)}>About</Link>
            <Link to='/contact' onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link to='/shop' onClick={() => setMenuOpen(false)}>Shop</Link>
          </nav>
          <div className='mt-4 flex flex-col gap-3'>
            {isLoggedIn ? (
              <>
                <Link to='/profile' onClick={() => setMenuOpen(false)} className='rounded-full border border-white/30 bg-white/10 px-5 py-3 text-white transition hover:bg-white/20 text-center'>Profile</Link>
                <button onClick={() => { logout(); setMenuOpen(false) }} className='rounded-full border border-white/30 bg-white/10 px-5 py-3 text-white transition hover:bg-white/20 text-center'>Logout</button>
              </>
            ) : (
              <>
                <Link to='/signin' onClick={() => setMenuOpen(false)} className='rounded-full border border-white/30 bg-white/10 px-5 py-3 text-white transition hover:bg-white/20 text-center'>Sign In</Link>
                <Link to='/signup' onClick={() => setMenuOpen(false)} className='rounded-full border border-white/30 bg-white px-5 py-3 text-black transition hover:bg-white/90 text-center'>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
