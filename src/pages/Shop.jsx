import React, { useEffect, useMemo, useState } from 'react'
import img from '../assets/images/Shopheader.png'
import { Link } from 'react-router-dom'
import products from '../Dummyproducts/products'
import ProductCard from '../components/ProductCard'
import { motion, AnimatePresence } from 'framer-motion'
import Footer from '../components/Layouts/Footer'
const Shop = () => {
  const itemsPerPage = 8
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPriceRange, setSelectedPriceRange] = useState('All')
  const [selectedSort, setSelectedSort] = useState('none')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const allItems = useMemo(
    () => Array.from({ length: 12 }).map((_, idx) => products[idx % products.length]),
    []
  )

  const priceRanges = useMemo(
    () => [
      { label: 'All', value: 'All' },
      { label: 'Under Rs. 1000', value: 'under-1000' },
      { label: 'Rs. 1000 - 2000', value: '1000-2000' },
      { label: 'Above Rs. 2000', value: 'above-2000' },
    ],
    []
  )

  const sortOptions = useMemo(
    () => [
      { label: 'None', value: 'none' },
      { label: 'Price: Low to High', value: 'low-high' },
      { label: 'Price: High to Low', value: 'high-low' },
    ],
    []
  )

  const filteredItems = useMemo(() => {
    const categoryFiltered = selectedCategory === 'All'
      ? allItems
      : allItems.filter((item) => item.category === selectedCategory)

    const priceFiltered = selectedPriceRange === 'All'
      ? categoryFiltered
      : categoryFiltered.filter((item) => {
          if (selectedPriceRange === 'under-1000') return item.price < 1000
          if (selectedPriceRange === '1000-2000') return item.price >= 1000 && item.price <= 2000
          if (selectedPriceRange === 'above-2000') return item.price > 2000
          return true
        })

    if (selectedSort === 'low-high') {
      return [...priceFiltered].sort((a, b) => a.price - b.price)
    }

    if (selectedSort === 'high-low') {
      return [...priceFiltered].sort((a, b) => b.price - a.price)
    }

    return priceFiltered
  }, [allItems, selectedCategory, selectedPriceRange, selectedSort])

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(allItems.map((item) => item.category)))],
    [allItems]
  )

  const totalItems = filteredItems.length
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage))

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory])

  const startIdx = (currentPage - 1) * itemsPerPage
  const endIdx = startIdx + itemsPerPage
  const visibleItems = filteredItems.slice(startIdx, endIdx)

  return (
    <div>
      <header className="-mt-24 relative h-[420px] sm:h-[520px] md:h-[720px] lg:h-[820px] bg-center bg-cover" style={{ backgroundImage: `url(${img})` }}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-3xl font-serif font-semibold sm:text-4xl md:text-5xl">Shop</h1>
            <p className="mt-3 text-sm sm:text-base md:text-lg">Browse our curated collection of resin art and home decor.</p>
            <div className="mt-6">
              <Link to="/shop" className="inline-block rounded-full bg-white px-6 py-2 text-sm font-semibold text-black hover:opacity-95">View Products</Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
<div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-stone-900">All Products</h2>
              <p className="text-sm text-stone-600">Showing {startIdx + 1}–{Math.min(endIdx, totalItems)} of {totalItems} products</p>
            </div>
            <button
              type="button"
              onClick={() => setIsFilterOpen(true)}
              className="rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              Open Filters
            </button>
        </div>

        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 px-4 py-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
            >
              <motion.div
                className="w-full max-w-2xl rounded-[2rem] bg-white p-8 shadow-2xl shadow-slate-950/30"
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.95 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                onClick={(event) => event.stopPropagation()}
              >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-900">Filter Products</h3>
                  <p className="text-sm text-slate-600">Choose category, price range, and sort order.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFilterOpen(false)}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                >
                  Close
                </button>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-stone-900">Category</h4>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${selectedCategory === category ? 'bg-stone-900 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-stone-900">Price</h4>
                  <div className="flex flex-wrap gap-2">
                    {priceRanges.map((range) => (
                      <button
                        key={range.value}
                        type="button"
                        onClick={() => setSelectedPriceRange(range.value)}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${selectedPriceRange === range.value ? 'bg-stone-900 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-stone-900">Sort</h4>
                <div className="flex flex-wrap gap-2">
                  {sortOptions.map((sort) => (
                    <button
                      key={sort.value}
                      type="button"
                      onClick={() => setSelectedSort(sort.value)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${selectedSort === sort.value ? 'bg-stone-900 text-white' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
                    >
                      {sort.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All')
                    setSelectedPriceRange('All')
                    setSelectedSort('none')
                  }}
                  className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setIsFilterOpen(false)}
                  className="rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white hover:bg-stone-800"
                >
                  Apply
                </button>
              </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 } }
          }}
        >
          {visibleItems.map((product, idx) => (
            <ProductCard key={`p-${startIdx + idx}`} product={product} itemId={product.id} />
          ))}
        </motion.div>

        {/* Pagination controls */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 rounded border bg-white/90 hover:opacity-90 disabled:opacity-50">Prev</button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} onClick={() => setCurrentPage(i + 1)} className={`px-3 py-1 rounded ${currentPage === i + 1 ? 'bg-stone-900 text-white' : 'bg-white/90'}`}>{i + 1}</button>
          ))}
          <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1 rounded border bg-white/90 hover:opacity-90 disabled:opacity-50">Next</button>
        </div>
      </main>
      <Footer/>
    </div>
  )
}

export default Shop