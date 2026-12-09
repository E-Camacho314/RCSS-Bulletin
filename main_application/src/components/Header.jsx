import React from 'react';
import './Header.css';

function Header() {
    return (
      <header className="header">
        <div className="logo">MyBrand</div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#elections">Elections</a>
          <a href="#comparisons">Comparisons</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
    );
  }
  
  export default Header;