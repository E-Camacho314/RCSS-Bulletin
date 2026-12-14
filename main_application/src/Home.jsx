import { useEffect, useState, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import './Home.css';

function Home() {  
  return (
   <div className="Main">
    <h1>Welcome to the RCSS-Bulletin</h1>
    <div id="paragraph">
        <h2>Project Overview</h2>
        <p>The RCSS-Bulletin is an interactive data visualization project exploring 
            county-level results of U.S. presidential elections ranging from 2000 to 2024.

            The project is intended to allow users to examine election data, specifically margins in an individual election and shifts between two elections.
            This particularly assists in comparing results between elections and identifying shifts in voting patterns.
        </p>
    </div>
    <div id="paragraph">
        <h1>Visualizations</h1>
        The two main visualizations are the Election choropleth map and the Election Comparison chloropleth map:
        <h2>Election Choropleth Map</h2>
        Users have the ability to choose from any of the listed elections to observe the results. 
        Information about each candidate, their total votes, and the total major-party votes in this election are available at the top. 
        Upon hovering over a county, individual county-level information is given regarding the vote counts and margin.
        <img src="/ElectionScreenshot.png"></img>
        <NavLink 
            to="/election" 
            style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
            >
            See the Election Visualization
        </NavLink>
        <h2>Election Comparison Choropleth Map</h2>
        Users can choose from any two elections to see the shift from the first election to the second. Similarly to the visualization above information about each candidate, their total votes, and the total major-party votes are available at the top. 
        Upon hovering over a county, individual county-level information is given regarding the vote counts, margins, and the shift from one election to another.
        <img src="/ComparisonScreenshot.png"></img>
        <NavLink 
            to="/comparison" 
            style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
            >
            See the Comparison Visualization
        </NavLink>
    </div>
   </div>
  )
}

export default Home