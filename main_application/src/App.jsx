import { useEffect, useState, useRef } from 'react'
import { drawMap } from './Visualization.js'
import './App.css'
import Header from './components/Header.jsx'
import ElectionView from './ElectionView.jsx'

function App() {
  
  return (
   <div className="Main">
    <Header />
    <ElectionView />
   </div>
  )
}

export default App
