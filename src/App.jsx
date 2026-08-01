import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import { Toaster } from "react-hot-toast"
import Products from './pages/Products'
import { useDispatch } from "react-redux"
import { setUser } from "./app/slices/authSlice"
import getUserFromServer from './helpers/getUserFromServer'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import "./App.css"
import { setCart } from './app/slices/cartSlice'
import Footer from './components/Footer'
import NotFound from './pages/NotFound'
import Cancel from './pages/Cancel'
import Success from './pages/Success'

const App = () => {
  const dispatch = useDispatch()
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved === 'dark'
  })
  const [isCartOpen, setIsCartOpen] = useState(false)

  const getUser = () => {
    getUserFromServer().then((data) => {
      if (data.success) {
        dispatch(setUser(data.user))
        dispatch(setCart(data.user.cart))
      }
    })
  }

  useEffect(() => {
    getUser()
  }, [])

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
      document.body.classList.add('dark')
      document.body.classList.remove('light')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      document.body.classList.remove('dark')
      document.body.classList.add('light')
      localStorage.setItem('theme', 'light')
    }
  }, [isDarkMode])

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-[#121212] text-white' : 'light bg-white text-black'} transition-colors duration-200`}>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Navbar 
          isDarkMode={isDarkMode} 
          setIsDarkMode={setIsDarkMode} 
          onOpenCart={() => setIsCartOpen(true)} 
        />
        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
        />
        <Routes>
          <Route path="/" element={<Home onOpenCart={() => setIsCartOpen(true)} />} />
          <Route path="/products" element={<Products onOpenCart={() => setIsCartOpen(true)} />} />
          <Route path="/products/:id" element={<ProductDetails onOpenCart={() => setIsCartOpen(true)} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login getUser={getUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/success" element={<Success getUser={getUser} />} />
          <Route path="/cancel" element={<Cancel />} />
          <Route path="/*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
