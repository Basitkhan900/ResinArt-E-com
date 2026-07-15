import React, { useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import products from '../Dummyproducts/products'
import ProductCard from './ProductCard'
import { motion } from 'framer-motion'
import Footer from './Layouts/Footer'

const ProductDetailspage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const numericId = parseInt(id || '1', 10)
  const product = products.find((p) => p.id === numericId) || products[(numericId - 1) % products.length]

  const related = useMemo(() => products.filter((p) => p.id !== product.id).slice(0, 4), [product])
  const [qty, setQty] = useState(1)
  const [selectedImage, setSelectedImage] = useState(product.image)

  const totalPrice = product.price * qty

  if (!product) return <div className="p-8">Product not found</div>

  return (
    <>
    
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-6">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-stone-700 hover:underline">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          Back to shop
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Images column (left) */}
        <div>
          <div className="p-0 rounded-lg">
            <div className="rounded-md flex items-center justify-center p-0">
              <img src={selectedImage} alt={product.name} className="w-full max-h-[560px] object-contain rounded-md" />
            </div>

            {/* Thumbnails */}
            <div className="mt-6 flex items-center gap-3">
              {products.slice(0,6).map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedImage(p.image)}
                  className={`flex-shrink-0 rounded-lg overflow-hidden border transition-shadow ${selectedImage === p.image ? 'ring-2 ring-rose-400 shadow-lg' : 'border-transparent'}`}
                >
                  <img src={p.image} alt={p.name} className="w-20 h-20 object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Details column (right) */}
        <aside className="space-y-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="text-xs uppercase tracking-widest text-stone-500">Product</div>
              <h1 className="mt-3 text-3xl md:text-4xl font-serif font-semibold leading-tight text-stone-900">{product.name}</h1>
              <p className="mt-4 text-sm text-stone-600 max-w-md">{product.disc}</p>
            </div>

            <button className="ml-6 h-10 w-10 rounded-full border flex items-center justify-center text-stone-600">♡</button>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-3xl md:text-4xl font-extrabold text-stone-900">Rs. {totalPrice}</div>
            <div className="text-sm text-stone-600">(120 reviews)</div>
          </div>

          <div className="mt-1 text-sm text-stone-500">(Rs. {product.price} each)</div>

          <div className="space-y-4 text-sm text-stone-700">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-stone-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c1.657 0 3-1.567 3-3.5S13.657 1 12 1 9 2.567 9 4.5 10.343 8 12 8zM6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/></svg>
              <div>High-quality materials and careful craftsmanship.</div>
            </div>
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-stone-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              <div>Personalized options available.</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center bg-stone-100 rounded-full">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2 text-lg">−</button>
              <div className="px-6 py-2 font-medium">{qty}</div>
              <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2 text-lg">+</button>
            </div>

            <button className="rounded-full bg-rose-500 text-white px-6 py-3 font-semibold shadow">Add to Cart</button>
          </div>

          <div className="text-xs text-stone-500">Complimentary shipping on orders over Rs.1500</div>

          <div className="mt-2 border-t pt-4">
            <details>
              <summary className="cursor-pointer text-sm font-medium">Ingredients & Details</summary>
              <div className="mt-3 text-sm text-stone-700">Full product details, materials and care instructions.</div>
            </details>
          </div>
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-stone-900 mb-6">Related products</h2>
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
        >
          {related.map((p) => (
            <ProductCard key={p.id} product={p} itemId={p.id} />
          ))}
        </motion.div>
         {/* <Footer/> */}
      </section>
    </div>
    <Footer/>
    </>
  )
}

export default ProductDetailspage
