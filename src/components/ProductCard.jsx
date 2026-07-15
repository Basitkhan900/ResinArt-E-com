
import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
}

const ProductCard = ({ product, itemId }) => {
  const navigate = useNavigate()

  const goToDetail = () => {
    navigate(`/product/${itemId}`)
  }

  const { addToCart } = useCart()

  const handleAddToCart = (event) => {
    event.stopPropagation()
    event.preventDefault()
    addToCart(product)
    navigate('/cart')
  }

  return (
    <motion.div
      onClick={goToDetail}
      role="button"
      tabIndex={0}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
      className="cursor-pointer bg-white rounded-[32px] border border-white/90 shadow-[0_20px_60px_rgba(15,23,42,0.08)] overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(15,23,42,0.12)]"
    >
      <div className="overflow-hidden h-64">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-6 text-center">
        <h3 className="text-2xl md:text-3xl font-semibold text-stone-900 mb-3">{product.name}</h3>
        <p className="text-sm text-stone-600 leading-relaxed mb-6">{product.disc}</p>
        <p className="text-xl font-semibold text-stone-900 mb-6">Rs. {product.price}</p>
        <button type="button" onClick={handleAddToCart} className="inline-flex w-full items-center justify-center rounded-full border border-stone-900 bg-white px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-stone-100">
          Add to Cart
        </button>
      </div>
    </motion.div>
  )
}

export default ProductCard
