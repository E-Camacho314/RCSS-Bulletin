import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

function Header() {
    return (
      <header className="header">
        <div id="header">
          <NavLink 
            to="/"
          >
            Home
          </NavLink>
          <NavLink 
            to="/election" 
            style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
          >
            Election
          </NavLink>
          <img src="/RCSSBulletin Logo.png" alt="RCSS Bulletin Logo"></img>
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
        </div>
      </header>
    );
  }
  
export default Header;