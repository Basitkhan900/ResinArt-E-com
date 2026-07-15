import React, { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import products from '../Dummyproducts/products'
import { useCart } from '../contexts/CartContext'

const AddtoCart = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { cartItems, addToCart, changeQuantity, removeFromCart } = useCart()
  const [addedMessage, setAddedMessage] = useState('')

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  )

  const shipping = cartItems.length ? 150 : 0
  const total = subtotal + shipping

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const addId = parseInt(params.get('add') || '', 10)
    if (!Number.isNaN(addId)) {
      const productToAdd = products.find((item) => item.id === addId)
      if (productToAdd) {
        addToCart(productToAdd)
        setAddedMessage(`${productToAdd.name} added to cart`)
        navigate('/cart', { replace: true })
      }
    }
  }, [location.search, navigate, addToCart])

  const removeItem = (id) => {
    removeFromCart(id)
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#62cff4] via-white to-[#62cff4] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-white/95 p-10 shadow-[0_40px_80px_rgba(15,23,42,0.08)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-600">Your cart</p>
              <h1 className="mt-4 text-4xl font-semibold">Review your selected resin pieces</h1>
              <p className="mt-3 max-w-2xl text-slate-600">Adjust quantities, remove items, or continue shopping before checking out.</p>
            </div>
            <div className="rounded-full bg-slate-900 px-5 py-3 text-white shadow-sm">{cartItems.length} items</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
        <div className="grid gap-10 xl:grid-cols-[1.45fr_0.85fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">Cart items</h2>
                  <p className="mt-2 text-sm text-slate-600">Manage the items you want to buy and update their quantity here.</p>
                </div>
                <Link to="/shop" className="text-sm font-semibold text-cyan-600 transition hover:text-cyan-500">Continue shopping</Link>
              </div>

              <div className="mt-8 space-y-4">
                {addedMessage && (
                  <div className="rounded-[1.75rem] border border-cyan-200 bg-cyan-50 p-4 text-sm text-cyan-900">
                    {addedMessage}
                  </div>
                )}
                {cartItems.length === 0 ? (
                  <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-600">
                    Your cart is currently empty.
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.id} className="flex flex-col gap-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <img src={item.image} alt={item.name} className="h-24 w-24 rounded-[1.5rem] object-cover" />
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
                          <p className="mt-2 text-sm text-slate-600">{item.disc}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-start gap-4 sm:items-end">
                        <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2">
                          <button onClick={() => changeQuantity(item.id, -1)} className="text-lg text-slate-700">−</button>
                          <span className="w-10 text-center text-sm font-semibold text-slate-900">{item.qty}</span>
                          <button onClick={() => changeQuantity(item.id, 1)} className="text-lg text-slate-700">+</button>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold text-slate-900">Rs. {item.price * item.qty}</p>
                          <p className="text-sm text-slate-500 line-through">Rs. {item.originalPrice * item.qty}</p>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="text-sm font-semibold text-rose-600 transition hover:text-rose-500">Remove</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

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
              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="mt-8 w-full rounded-full bg-slate-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Proceed to Checkout
              </button>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <h3 className="text-xl font-semibold">Need help?</h3>
              <p className="mt-3 text-sm text-slate-600">Contact support for gift wrapping, custom deal questions, or shipping info.</p>
              <button onClick={() => navigate('/contact')} className="mt-6 w-full rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
                Contact support
              </button>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default AddtoCart
