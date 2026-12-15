import { useEffect, useState, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import './Home.css';

function About() {  
  return (
   <div className="Main">
    <h1>About the RCSS-Bulletin</h1>
    <div id="paragraph">
        <h2>Project Overview</h2>
        <p>The RCSS-Bulletin is an interactive data visualization project exploring 
            county-level results of U.S. presidential elections ranging from 2000 to 2024.

            The project is intended to allow users to examine election data, specifically margins in an individual election and shifts between two elections.
            This particularly assists in comparing results between elections and identifying shifts in voting patterns.
        </p>
    </div>
    <div id="paragraph">
        <h1>Data Sources</h1>
        <h2>MIT Election Lab</h2>
        Used to obtain county-level results for all presidential elections from 2000 - 2024. This was the main data set used throughout the project. Link: https://electionlab.mit.edu/data#data
        <h2>U.S. county geographic data</h2>
        us-atlas TopoJSON file used to render the foundational map. Link: https://github.com/topojson/us-atlas
        <h2>Wikimedia Commons</h2>
        Used to obtain candidate portraits for the election information panel. Further information found in the Footer.
    </div>
    <div id="paragraph">
        <h1>Methodology</h1>
        The initial csv data file was processed by a Python script using Pandas (a data analysis tool), to manipulate the original data into a usable JSON file.
        The original data had individual records for each candidate, which were then filtered to remove third-party candidates, and then the remaining Democratic and Republican rows were merged into one record per county per election.
        Afterwards, the script calculates the individual margins for each county via the formula below. From there, the file is split by election year.
        During the rendering process, the comparison visualization completes an additional step by calculating the shift per county between the two chosen elections using the equation below.
        Both margins and shift are shown as percentages.
        <h2>Electoral Margin</h2>
        This calculation results in a positive number indicating a Democratic shift and a negative number to indicate a Republican shift. 
        A net zero would be the result of a stalemate.
        <h3>Margin = <sup>D-R</sup>&frasl;<sub>D+R</sub> x 100</h3>
        <h2>Electoral Shift</h2>
        <h3>Shift = Margin<sub>E2</sub> - Margin<sub>E1</sub></h3>
    </div>
    <div id="paragraph">
        <h1>Technologies</h1>
        <h2>Python</h2>
        Data Processing
        <h2>Pandas</h2>
        Cleaning, manipulating, and transforming the original MIT Election Lab dataset
        <h2>JavaScript</h2>
        Application functionality
        <h2>React</h2>
        Frontend development and interface
        <h2>D3.js</h2>
        Geographic visualization and interactions (Zoom, Tooltip)
        <h2>TopoJSON</h2>
        Geographic boundaries fed into the visualization
        <h2>Vite</h2>
        Development and build tooling
    </div>
    <div id="paragraph">
        <h1>Limitations</h1>
        <h2>Alaska</h2>
        The geographic dataset represents counties, while the election results available in the source use congressional districts for Alaska. 
        Consequently, Alaska is not displayed in the county-level visualization.
        <h2>Oglala Lakota County</h2>
        This county's data is only available for the 2016 and 2020 elections. 
        Prior and subsequent elections will only show a gray color and no data.
        <h2>Third Party Candidates</h2>
        The electoral margin calculation considers only Democratic and Republican votes. Third-party candidates are still present in the original dataset.
        <h2>Geographic Boundaries</h2>
        County boundaries and reporting conventions can change between election cycles, potentially affecting comparisons.
        <h2>Aggregate Results</h2>
        Changes in county-level margins do not necessarily indicate that individual voters changed their political preferences.
    </div>
   </div>
  )
}

export default About