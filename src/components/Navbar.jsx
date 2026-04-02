import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='nav-bar'>
  <h1 className='logo'>ShopVerse</h1>

  <div className="nav-links">
    <Link to="/" className='link'>Shop</Link>
    <Link to="/cart" className='link'>Cart</Link>
  </div>
</div>
  )
}

export default Navbar