import { useEffect, useState, useRef } from 'react'
import { drawMap } from './Visualization.js'
import Selector from './components/Selector.jsx'
import ElectionInfo from './components/ElectionInfo.jsx';

function ElectionView() {

  const [currentFile, setFile] = useState('/data/processed/county_results_2024.json');

  const mapRef = useRef(null)

  useEffect(() => {
    return drawMap(mapRef.current, currentFile)
  }, [currentFile])
  
  return (
   <div className="Main">
        <Selector 
            selected={currentFile}
            onChange={setFile}
        />
        <ElectionInfo
            fileName={currentFile}
        />
        <div id="map" ref={mapRef}></div>
   </div>
  )
}

export default ElectionView