import React from 'react'
import './CSS/HeadFoot.css'
import { Link } from 'react-router-dom'
import logo from '../components/assests/logo.png'
import './CSS/Heater.css'

function Header() {
  return (
    <div className="header">
      <div className="logo-container">
        <img src={logo} alt="Logo" className="logo" height='200px' width='250px' />
      </div>
      <nav className="head-item">
        <ul className="list-item">
          <Link to="/home"><li>Home</li></Link>
          <Link to="/about"><li>About</li></Link>
          <Link to="/contact"><li>Contact</li></Link>
          <Link to='/todo'><li>Todo</li></Link>
        </ul>
      </nav>
    </div>
  )
}

export default Header