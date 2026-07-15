import React from 'react'
import Headerimg2 from '../assets/images/NewHeader.png'
const Header2 = () => {
  return (
    <div className="relative overflow-hidden shadow-[0_30px_70px_rgba(15,23,42,0.12)]">
      <div className="relative h-[320px] sm:h-[520px] md:h-[620px] lg:h-[500px]">
        <img src={Headerimg2} alt="Resin art header" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <div className="w-full max-w-3xl">
            <h1 className="text-3xl font-serif font-semibold drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] sm:text-4xl md:text-5xl lg:text-6xl">Discover the Art of Resin</h1>
            <p className="mt-4 text-base leading-7 drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] sm:text-lg md:text-xl">Handcrafted Resin Art for Every Space</p>
            <button className="mt-8 rounded-full bg-white/30 px-8 py-3 text-sm font-bold text-white transition hover:bg-slate-100 hover:text-black sm:px-10 sm:py-4 sm:text-base">Explore our Products</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header2
