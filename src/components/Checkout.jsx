import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

const Checkout = () => {
  const navigate = useNavigate()
  const { cartItems, subtotal, shipping, total, clearCart } = useCart()
  const [orderStatus, setOrderStatus] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    paymentMethod: 'Credit Card',
  })


  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!cartItems.length) {
      setOrderStatus('Your cart is empty. Add items before checkout.')
      return
    }
    if (!form.name || !form.email || !form.address || !form.city || !form.postalCode || !form.country) {
      setOrderStatus('Please complete all required fields.')
      return
    }

    const orderData = {
      customer: form,
      items: cartItems,
      subtotal,
      shipping,
      total,
      placedAt: new Date().toISOString(),
    }

    clearCart()
    setOrderStatus('success')
    console.log('Order placed:', orderData)
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#62cff4] via-white to-[#62cff4] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-white/95 p-10 shadow-[0_40px_80px_rgba(15,23,42,0.08)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => navigate('/cart')}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                ← Back to Cart
              </button>
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-600">Checkout</p>
                <h1 className="mt-4 text-4xl font-semibold">Complete your order</h1>
                <p className="mt-3 max-w-2xl text-slate-600">Fill in your details and confirm payment to finalize the purchase.</p>
              </div>
            </div>
            <div className="rounded-full bg-slate-900 px-5 py-3 text-white shadow-sm">{cartItems.length} items</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
        {orderStatus === 'success' ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-[0_20px_60px_rgba(15,23,42,0.08)] text-center">
            <h2 className="text-4xl font-semibold text-slate-900">Thank you for your order!</h2>
            <p className="mt-4 text-slate-600">Your purchase is confirmed and we will send order updates to your email.</p>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="mt-8 rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <div className="grid gap-10 xl:grid-cols-[1.35fr_0.85fr]">
            <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-slate-900">Billing details</h2>
                <p className="mt-2 text-sm text-slate-600">Enter your contact and shipping information below.</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Full name</span>
                  <input name="name" value={form.name} onChange={handleChange} className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Email</span>
                  <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" placeholder="you@example.com" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-sm font-semibold text-slate-700">Shipping address</span>
                  <input name="address" value={form.address} onChange={handleChange} className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" placeholder="123 Resin Street" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">City</span>
                  <input name="city" value={form.city} onChange={handleChange} className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" placeholder="City" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">State</span>
                  <input name="state" value={form.state} onChange={handleChange} className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" placeholder="State" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Postal code</span>
                  <input name="postalCode" value={form.postalCode} onChange={handleChange} className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" placeholder="Postal code" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Country</span>
                  <input name="country" value={form.country} onChange={handleChange} className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" placeholder="Country" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-sm font-semibold text-slate-700">Phone number</span>
                  <input name="phone" value={form.phone} onChange={handleChange} className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" placeholder="Phone number" />
                </label>
              </div>

              <div className="mt-10 rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-xl font-semibold text-slate-900">Payment method</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {['Credit Card', 'PayPal', 'Cash on Delivery'].map((method) => (
                    <label key={method} className={`block rounded-[1.5rem] border px-4 py-4 ${form.paymentMethod === method ? 'border-cyan-500 bg-white shadow-sm' : 'border-slate-300 bg-slate-50'}`}>
                      <input type="radio" name="paymentMethod" value={method} checked={form.paymentMethod === method} onChange={handleChange} className="mr-3" />
                      <span className="text-slate-900">{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Place order
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/cart')}
                  className="rounded-full border border-slate-300 bg-white px-8 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Back to cart
                </button>
              </div>
              {orderStatus && orderStatus !== 'success' && (
                <p className="mt-6 text-sm font-semibold text-rose-600">{orderStatus}</p>
              )}
            </form>

            <aside className="space-y-6">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
                <h3 className="text-2xl font-semibold">Order summary</h3>
                <div className="mt-6 space-y-4 text-sm text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Shipping</span>
                    <span>Rs. {shipping}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-base font-semibold text-slate-900">
                    <span>Total</span>
                    <span>Rs. {total}</span>
                  </div>
                </div>
                <div className="mt-6 rounded-[1.5rem] bg-slate-900 px-5 py-4 text-white">
                  <p className="text-sm uppercase tracking-[0.25em] text-cyan-200">Order total</p>
                  <p className="mt-2 text-3xl font-semibold">Rs. {total}</p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
                <h3 className="text-xl font-semibold">Need support?</h3>
                <p className="mt-3 text-sm text-slate-600">Reach out for assistance with shipping, custom orders, or payment questions.</p>
                <button onClick={() => navigate('/contact')} className="mt-6 w-full rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
                  Contact support
                </button>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  )
}

export default Checkout
