import React from 'react'
import Aboutimg from '../assets/images/Aboutimg.png'

const AboutSec = () => {
  return (
    <section className='mx-auto max-w-7xl px-6 py-16'>
      <div className='mb-12 text-center'>
        {/* <p className='text-sm uppercase tracking-[0.35em] text-blue-500'>Our Story</p> */}
        <h2 className='mt-4 text-4xl font-bold text-stone-900'>About Us</h2>
        <p className='mx-auto mt-4 max-w-3xl text-base leading-8 text-stone-600'>We create beautiful handcrafted resin art pieces designed to brighten homes and inspire creativity. Every creation is made with care, quality materials, and a deep love for craftsmanship.</p>
      </div>

      <div className='grid gap-10 xl:grid-cols-[1.1fr_0.9fr] items-center'>
        <div className='space-y-8'>
          <div className='grid gap-6 md:grid-cols-2'>
            <div className='rounded-[32px] bg-white/90 p-7 shadow-[0_25px_50px_rgba(15,23,42,0.08)] border border-white'>
              <h3 className='text-2xl font-semibold text-stone-900 mb-3'>Craftsmanship at every step</h3>
              <p className='text-stone-600 leading-8'>Our resin pieces are carefully handcrafted to ensure unique detail, premium finish, and lasting quality.</p>
            </div>
            <div className='rounded-[32px] bg-white/90 p-7 shadow-[0_25px_50px_rgba(15,23,42,0.08)] border border-white'>
              <h3 className='text-2xl font-semibold text-stone-900 mb-3'>Designed for your space</h3>
              <p className='text-stone-600 leading-8'>We design each product to make your room feel warm, elegant, and full of personality.</p>
            </div>
          </div>

          <div className='rounded-[32px] bg-white/90 p-7 shadow-[0_25px_50px_rgba(15,23,42,0.08)] border border-white'>
            <h3 className='text-2xl font-semibold text-stone-900 mb-3'>Why choose ResinArt?</h3>
            <p className='text-stone-600 leading-8'>From custom keychains to decorative home accents, our resin art is made to bring a luxury feel to every room. Trust our craftsmanship for thoughtful, lasting designs.</p>
          </div>
        </div>

        <div className='mx-auto w-full max-w-[700px] overflow-hidden rounded-[36px] border border-white/80 shadow-[0_30px_70px_rgba(15,23,42,0.08)]'>
          <img src={Aboutimg} alt='About Resin Art' className='h-[420px] w-full object-cover sm:h-[500px]' />
        </div>
      </div>
    </section>
  )
}

export default AboutSec
