import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Layouts/Navbar'
import CustomCursor from './components/CustomCursor'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Deals from './pages/Deals'
import About from './pages/About'
import Contact from './pages/Contact'
import DealsDetailspage from './components/DealsDetailspage'
import AddtoCart from './components/AddtoCart'
import Checkout from './components/Checkout'
import ProductDetailspage from './components/ProductDetailspage'
import SignIn from './pages/Auth/SignIn'
import SignUp from './pages/Auth/SignUp'
import { CartProvider } from './contexts/CartContext'

function App() {
  return (
    <CartProvider>
      <Router>
        <CustomCursor />
        <Navbar />
        <div className='pt-16'>
          <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/shop' element={<Shop />} />
          <Route path='/about' element={<About />} />
          <Route path='/deals' element={<Deals />} />
          <Route path='/deals/:id' element={<DealsDetailspage />} />
          <Route path='/cart' element={<AddtoCart />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/product/:id' element={<ProductDetailspage />} />
          <Route path='/signin' element={<SignIn />} />
          <Route path='/signup' element={<SignUp />} />
        </Routes>
      </div>
    </Router>
  </CartProvider>
  )
}

export default App
