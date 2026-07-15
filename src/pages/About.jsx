import React from 'react'
import img from '../assets/images/Abouthead.png'
import Footer from '../components/Layouts/Footer'

const About = () => {
  return (
    <main>
      <section className="relative h-[520px] sm:h-[720px] overflow-hidden">
        <img
          src={img}
          alt="About header"
          className="w-full h-full object-cover absolute top-0 left-0 z-0"
        />
        <div className="absolute inset-0 bg-black/40 z-5" />
        <div className="absolute top-[60%] sm:top-[55%] left-1/2 w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 px-4 text-center z-10 text-white">
          <p className="text-sm uppercase tracking-[0.35em] text-red-500 mb-4">About ResinArt</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold mb-4 tracking-tight drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]">
            Handmade Resin Creations Designed with Passion
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed mb-8 text-slate-100/90">
            We create unique resin art pieces that brighten homes, celebrate special moments, and bring timeless texture to any space.
          </p>
        </div>
      </section>

      <section className="text-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_0.8fr] items-center">
            <div>
              <span className="inline-block text-sm uppercase tracking-[0.35em] text-red-500 mb-3">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold mb-5">
                Crafted by hand, inspired by creativity.
              </h2>
              <p className="text-base sm:text-lg leading-8 text-slate-700 mb-6">
                ResinArt began as a small studio built around a love for bold color, organic form, and the beautiful unpredictability of resin. Every piece is hand-poured, finished with care, and designed to become the centerpiece of your home.
              </p>
              <p className="text-base sm:text-lg leading-8 text-slate-700">
                We blend modern design with artisan techniques so your space feels personal, expressive, and full of life.
              </p>
            </div>
            <div className="rounded-3xl bg-white/90 p-8 shadow-2xl shadow-slate-950/10">
              <h3 className="text-2xl font-semibold mb-4">What We Believe In</h3>
              <ul className="space-y-4 text-slate-700">
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-red-500" />
                  Thoughtful resin art made to last a lifetime.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-red-500" />
                  Sustainable packaging, local production, and careful finishing.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-red-500" />
                  Designs that feel modern, expressive, and easy to live with.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="text-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-red-500 mb-3">Why choose us</p>
            <h2 className="text-3xl sm:text-4xl font-semibold">
              The perfect blend of art, durability, and style.
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">Custom designs</h3>
              <p className="text-slate-700 leading-7">
                Choose from ready-made pieces or request a custom color palette and shape tailored to your room.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">Premium materials</h3>
              <p className="text-slate-700 leading-7">
                Each project uses high-quality resin, pigment, and finish so every product feels polished and long-lasting.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-3">Fast support</h3>
              <p className="text-slate-700 leading-7">
                We help you choose the right piece, answer design questions, and ensure your order arrives beautifully.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="text-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-10 sm:p-14 lg:p-16 shadow-2xl shadow-slate-950/10">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-red-500 mb-3">Ready to transform your space?</p>
                <h2 className="text-3xl sm:text-4xl font-semibold mb-4">
                  Discover a resin piece made for your home.
                </h2>
                <p className="text-slate-700 leading-8">
                  Browse our shop, explore new arrivals, and choose art that fits your style. Every piece is created with care and attention to detail.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
                <a href="/shop" className="inline-flex items-center justify-center rounded-full bg-red-500 px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-600">
                  Shop now
                </a>
                <a href="/contact" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-900 transition hover:bg-slate-100">
                  Contact us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </main>
  )
}

export default About
