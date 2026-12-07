import { useEffect, useState, useRef } from 'react'
import { drawMap } from './Visualization.js'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const mapRef = useRef(null)

  useEffect(() => {
    return drawMap(mapRef.current)
  }, [])
  
  return (
   <div className="Main">
    <h1>RCSS - Bulletin</h1>
    <div id="map" ref={mapRef}></div>
   </div>
  )
}

export default App
