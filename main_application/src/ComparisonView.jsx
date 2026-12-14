import { useEffect, useState, useRef } from 'react'
import { drawMap } from './Comparison.js'
import DualSelector from './components/DualSelectors.jsx'
import DualElectionInfo from './components/DualElections.jsx';

function ComparisonView() {

  const [currentFile1, setFile] = useState('/data/processed/county_results_2000.json');

  const [currentFile2, setFile2] = useState('/data/processed/county_results_2024.json');

  const [zoomControls, setZoomControls] = useState(null);

  useEffect(() => {
      const controls = drawMap("#map", currentFile1, currentFile2);
      setZoomControls(controls);
  }, [currentFile1, currentFile2]);
  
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
    <div className="zoom-controls">
        <button onClick={zoomControls?.zoomIn}>+</button>
        <button onClick={zoomControls?.zoomOut}>−</button>
    </div>
    <div id="map"></div>
   </div>
  )
}

export default ComparisonView