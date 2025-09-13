import React from 'react'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Item from './pages/Item'
import Footer from './components/Footer'
import Favorites from './pages/Favorites'





const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/menu' element={<Menu/>} />
        <Route path='/cart' element={<Cart/>} />
        <Route path='/checkout' element={<Checkout/>} />
        <Route path='/items/:itemid' element={<Item/>} />
        <Route path='/favorite' element={<Favorites/>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
