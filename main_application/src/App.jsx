import { useEffect, useState, useRef } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ElectionView from './ElectionView.jsx';
import ComparisonView from './ComparisonView.jsx';
import Home from './Home.jsx';
import About from './About.jsx';

function App() {
  
  return (
   <div className="gradient-bg">
    <BrowserRouter>
      <Header />
      <main style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/election" element={<ElectionView />} />
          <Route path="/comparison" element={<ComparisonView />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </BrowserRouter>
    <Footer />
   </div>
  )
}

export default App
