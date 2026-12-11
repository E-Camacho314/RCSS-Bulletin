import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

function Header() {
    return (
      <header className="header">
        <div className="logo">MyBrand</div>
          <NavLink 
            to="/" 
            style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
          >
            Home
          </NavLink>
          <NavLink 
            to="/election" 
            style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
          >
            Election
          </NavLink>
          <NavLink 
            to="/comparison" 
            style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
          >
            Comparisons
          </NavLink>
          <NavLink 
            to="/about" 
            style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
          >
            About
          </NavLink>
          <NavLink 
            to="/contact" 
            style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
          >
            Contact
          </NavLink>
      </header>
    );
  }
  
export default Header;