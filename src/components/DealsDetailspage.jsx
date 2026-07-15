import React, { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import products from '../Dummyproducts/products'
import ProductCard from './ProductCard'
import { useCart } from '../contexts/CartContext'
import { motion } from 'framer-motion'
import Footer from './Layouts/Footer'

const DealsDetailspage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const numericId = parseInt(id || '1', 10)
  const product = products.find((productItem) => productItem.id === numericId) || products[0]
  const [qty, setQty] = useState(1)
  const [selectedImage, setSelectedImage] = useState(product.image)

  useEffect(() => {
    setSelectedImage(product.image)
    setQty(1)
  }, [product])

  const { addToCart } = useCart()

  const relatedProducts = useMemo(
    () => products.filter((item) => item.id !== product.id).slice(0, 4),
    [product]
  )

  const dealPrice = product.price
  const originalPrice = product.price + 350
  const savings = originalPrice - dealPrice
  const totalPrice = dealPrice * qty

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#62cff4] via-white to-[#62cff4] px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-[0_40px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-12">
          <div className="mb-8 flex flex-col gap-6 rounded-[2rem] border border-slate-200 bg-slate-900/5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                <span>←</span>
                Back
              </button>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-600">Limited time deal</p>
                <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">Deal details</h1>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">Explore this special offer and discover how much you save on custom resin gifts today.</p>
              </div>
            </div>
            <div className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm">Save Rs. {savings}</div>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
            <div className="space-y-8">
              <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100">
                <img src={selectedImage} alt={product.name} className="w-full object-cover" />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {products.slice(0, 3).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedImage(item.image)}
                    className={`overflow-hidden rounded-[1.25rem] border p-1 transition ${selectedImage === item.image ? 'border-cyan-500 shadow-lg' : 'border-transparent bg-white/80 hover:border-slate-300'}`}
                  >
                    <img src={item.image} alt={item.name} className="h-24 w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="space-y-3">
                <div className="text-xs uppercase tracking-[0.35em] text-slate-500">{product.category} Deal</div>
                <h2 className="text-3xl font-semibold leading-tight text-slate-900">{product.name}</h2>
                <p className="text-sm leading-7 text-slate-600">{product.disc}</p>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Deal price</p>
                    <div className="mt-2 text-4xl font-semibold text-slate-900">Rs. {dealPrice}</div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500 line-through">Rs. {originalPrice}</p>
                    <p className="text-sm font-semibold text-emerald-600">Save Rs. {savings}</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] bg-white p-4 text-sm text-slate-700">Free gift wrap on this deal</div>
                  <div className="rounded-[1.5rem] bg-white p-4 text-sm text-slate-700">Fast delivery in 3–5 business days</div>
                </div>
              </div>

              <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Quantity</span>
                  <div className="flex items-center rounded-full border border-slate-200 bg-slate-100">
                    <button type="button" onClick={() => setQty((value) => Math.max(1, value - 1))} className="px-4 py-3 text-lg text-slate-700">−</button>
                    <span className="px-6 py-3 text-base font-semibold text-slate-900">{qty}</span>
                    <button type="button" onClick={() => setQty((value) => value + 1)} className="px-4 py-3 text-lg text-slate-700">+</button>
                  </div>
                </div>
                <div className="rounded-[1.5rem] bg-slate-900 px-5 py-4 text-white">
                  <p className="text-sm uppercase tracking-[0.25em] text-cyan-200">Total</p>
                  <p className="mt-2 text-3xl font-semibold">Rs. {totalPrice}</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, qty)
                    navigate('/cart')
                  }}
                  className="inline-flex min-w-[160px] items-center justify-center rounded-full bg-cyan-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-cyan-500"
                >
                  Add to Cart
                </button>
                <button type="button" onClick={() => navigate(-1)} className="inline-flex min-w-[160px] items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">Back to Deals</button>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">Deal details</p>
                <ul className="mt-4 space-y-2">
                  <li>✓ Personalized gift-ready packaging.</li>
                  <li>✓ High-shine resin finish with long-lasting durability.</li>
                  <li>✓ Perfect for birthdays, anniversaries, and special occasions.</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Related deals</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">Customers also love</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-600">Explore more products available with special pricing and fast checkout.</p>
        </div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} itemId={item.id} />
          ))}
        </motion.div>
      </section>
      <Footer/>
    </main>
  )
}

export default DealsDetailspage
