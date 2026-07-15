import React from 'react'
import Headerimg from '../assets/images/Header1.png'
const Header1 = () => {
  return (
    <div className="relative h-[620px] sm:h-[720px] overflow-hidden">
      <img src={Headerimg} alt="Header 1" 
      className="w-full h-full object-cover absolute top-0 left-0 z-0"
      />
      <div className="absolute inset-0 bg-black/30 z-5" />
      <div className="absolute top-[60%] sm:top-[55%] left-1/2 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 px-4 text-center z-10 text-white">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold mb-4 tracking-tight drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]">Handcrafted Resin Art for Every Space</h1>
        <p className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed mb-8 text-slate-100/90">Discover unique, handcrafted resin art pieces that will transform any room into a stunning showcase of creativity and craftsmanship.</p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button className="rounded-full border border-white bg-white/30 px-8 py-3 text-sm font-bold text-white transition hover:bg-white/20">Shop Now</button>
          <button className="rounded-full border border-white bg-white px-8 py-3 text-sm font-bold text-black transition hover:bg-white/90">Deals</button>
        </div>
      </div>
    </div>
  )
}

export default Header1
