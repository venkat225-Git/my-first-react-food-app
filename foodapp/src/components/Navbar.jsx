import React from 'react'
import logo from '../assets/logo.jpg'
import './Navbar.css'
import { Link } from 'react-router-dom'

const Navbar = () => {

  return (
    <div className='navbar'>
      <div className='logo'>
        <Link to="/"><img src={logo} className='img'></img></Link>
      </div>
      <div>
        <input 
        placeholder='search your food'
        ></input>
      </div>
      <div>
        <ul className='list'>
          <Link to="/menu"><li>Menu</li></Link>
          <Link to="/cart"><li>cart</li></Link>
          <Link to="/favoriate"><li>Favorites</li></Link>
        </ul>

      </div>
    </div>
  )
}

export default Navbar