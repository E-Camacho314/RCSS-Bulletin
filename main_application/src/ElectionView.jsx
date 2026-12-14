import { useEffect, useState, useRef } from 'react'
import { drawMap } from './Visualization.js'
import Selector from './components/Selector.jsx'
import ElectionInfo from './components/ElectionInfo.jsx';

function ElectionView() {

  const [currentFile, setFile] = useState('/data/processed/county_results_2024.json');

  const [zoomControls, setZoomControls] = useState(null);

    useEffect(() => {
        const controls = drawMap("#map", currentFile);
        setZoomControls(controls);
    }, [currentFile]);
  
  return (
   <div className="Main">
        <Selector 
            selected={currentFile}
            onChange={setFile}
        />
        <ElectionInfo
            fileName={currentFile}
        />
        <div className="zoom-controls">
            <button onClick={zoomControls?.zoomIn}>+</button>
            <button onClick={zoomControls?.zoomOut}>−</button>
        </div>
        <div id="map"></div>
   </div>
  )
}

export default ElectionView