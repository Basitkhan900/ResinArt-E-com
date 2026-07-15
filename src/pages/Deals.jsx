import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import products from '../Dummyproducts/products'
import Header1Img from '../assets/images/Header1.png'
import Footer from '../components/Layouts/Footer'

const dealHighlights = [
  {
    title: 'Flash Sale',
    description: 'Save up to 30% on personalized keychains and name stands.',
    badge: 'Today only',
  },
  {
    title: 'Bundle Offer',
    description: 'Buy 2 custom gifts and get free gift wrapping on every order.',
    badge: 'Best value',
  },
  {
    title: 'Free Shipping',
    description: 'Enjoy complimentary shipping on orders over Rs. 2,500.',
    badge: 'Limited time',
  },
]

const Deals = () => {
  const dealProducts = products.map((product, index) => ({
    ...product,
    originalPrice: product.price + (index === 1 ? 400 : index === 2 ? 300 : index === 3 ? 180 : 120),
  }))

  return (
    <main className="bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#62cff4] via-white to-[#62cff4] px-6 py-20 sm:px-10 lg:px-16">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${Header1Img})` }} />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
            <div className="space-y-6">
              <span className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white">Hot Deals</span>
              <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">Discover the best deals on custom resin gifts.</h1>
              <p className="max-w-3xl text-base leading-8 text-white sm:text-lg">Shop limited-time offers on handcrafted keychains, name stands, and birthday frames. Each deal is curated to give you quality, style, and savings.</p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link to="/shop" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">Browse Deals</Link>
                <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-slate-900 bg-white px-8 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">Ask About Custom Orders</Link>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {dealHighlights.map((deal) => (
                <motion.article
                  key={deal.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-900">{deal.badge}</p>
                      <h2 className="mt-3 text-2xl font-semibold text-slate-900">{deal.title}</h2>
                    </div>
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white">Hot</span>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-slate-600">{deal.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-gradient-to-r from-[#62cff4] via-white to-[#62cff4] px-6 py-16 sm:px-10 lg:px-16 rounded-[2rem]">
        <div className="mx-auto mb-10 flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-900">Featured Deal Picks</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">Shop curated offers for every occasion.</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-600">Each product below has been handpicked for strong savings, fast delivery, and impressive presentation.</p>
        </div>

        <div className="mx-auto grid w-full max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dealProducts.map((product) => (
            <Link key={product.id} to={`/deals/${product.id}`} className="group">
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(15,23,42,0.12)]"
              >
                <div className="relative overflow-hidden bg-slate-100">
                  <img src={product.image} alt={product.name} className="h-64 w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-cyan-600 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white">Deal</span>
                </div>
                <div className="space-y-4 p-6 text-center">
                  <h3 className="text-2xl font-semibold text-slate-900">{product.name}</h3>
                  <p className="text-sm leading-6 text-slate-600">{product.disc}</p>
                  <div className="flex items-center justify-center gap-3 text-center">
                    <p className="text-2xl font-semibold text-slate-900">Rs. {product.price}</p>
                    <p className="text-sm text-slate-500 line-through">Rs. {product.originalPrice}</p>
                  </div>
                  <div className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition group-hover:bg-slate-800">View Deal</div>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#62cff4] via-white to-[#62cff4] px-6 py-16 text-slate-900 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-slate-200 bg-white/80 p-10 shadow-[0_30px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Deals Newsletter</p>
              <h2 className="text-4xl font-semibold sm:text-5xl">Never miss the next big offer.</h2>
              <p className="max-w-2xl text-base leading-8 text-slate-200">Subscribe for early access to limited drops, custom order discounts, and seasonal promotions delivered straight to your inbox.</p>
            </div>
            <form className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <input type="email" placeholder="Enter your email" className="w-full rounded-full border border-white/20 bg-slate-950/60 px-6 py-4 text-sm text-white placeholder:text-slate-300 outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30" />
              <button type="submit" className="rounded-full bg-cyan-400 px-8 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
      <Footer/>
    </main>
  )
}

export default Deals
    