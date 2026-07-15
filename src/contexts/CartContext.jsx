import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
  const getInitialCart = () => {
    if (typeof window === 'undefined') return []
    const stored = sessionStorage.getItem('cartItems')
    return stored ? JSON.parse(stored) : []
  }

  const [cartItems, setCartItems] = useState(getInitialCart)

  useEffect(() => {
    if (typeof window === 'undefined') return
    sessionStorage.setItem('cartItems', JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = useCallback((product, quantity = 1) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.id === product.id)
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + quantity } : item
        )
      }
      return [...items, { ...product, qty: quantity, originalPrice: product.price + 180 }]
    })
  }, [])

  const updateQuantity = useCallback((id, quantity) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, quantity) } : item
      )
    )
  }, [])

  const changeQuantity = useCallback((id, value) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + value) } : item
      )
    )
  }, [])

  const removeFromCart = useCallback((id) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.qty || 0), 0),
    [cartItems]
  )

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  )

  const shipping = useMemo(() => (cartItems.length ? 150 : 0), [cartItems.length])
  const total = useMemo(() => subtotal + shipping, [subtotal, shipping])

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        shipping,
        total,
        addToCart,
        updateQuantity,
        changeQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
