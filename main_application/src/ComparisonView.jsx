import { useEffect, useState, useRef } from 'react'
import { drawMap } from './Comparison.js'
import Selector from './components/Selector.jsx'

function ComparisonView() {

  const [currentFile1, setFile] = useState('/data/processed/county_results_2000.json');

  const [currentFile2, setFile2] = useState('/data/processed/county_results_2024.json');

  const mapRef = useRef(null)

  useEffect(() => {
    return drawMap(mapRef.current, currentFile1, currentFile2)
  }, [currentFile1, currentFile2])
  
  return (
   <div className="Main">
    <Selector 
        selected={currentFile1}
        onChange={setFile}
    />
    <Selector 
        selected={currentFile2}
        onChange={setFile2}
    />
    <div id="map" ref={mapRef}></div>
   </div>
  )
}

export default ComparisonView