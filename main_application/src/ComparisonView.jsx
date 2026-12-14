import { useEffect, useState, useRef } from 'react'
import { drawMap } from './Comparison.js'
import DualSelector from './components/DualSelectors.jsx'
import DualElectionInfo from './components/DualElections.jsx';

function ComparisonView() {

  const [currentFile1, setFile] = useState('/data/processed/county_results_2000.json');

  const [currentFile2, setFile2] = useState('/data/processed/county_results_2024.json');

  const mapRef = useRef(null)

  useEffect(() => {
    return drawMap(mapRef.current, currentFile1, currentFile2)
  }, [currentFile1, currentFile2])
  
  return (
   <div className="Main">
    <DualSelector 
        selected1={currentFile1}
        selected2={currentFile2}
        onChange1={setFile}
        onChange2={setFile2}
    />
    <div id="info">
    <DualElectionInfo
        fileName1={currentFile1}
        fileName2={currentFile2}
    />
    </div>
    <div id="map" ref={mapRef}></div>
   </div>
  )
}

export default ComparisonView