import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="nav-bar flex justify-between px-15 py-5 bg-green-800">
        <div className="logo">
          SHUBHAM
        </div>
        <div className="links flex gap-4">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/product">Product</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>

  )
}

export default Navbar