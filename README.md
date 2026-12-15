About the RCSS-Bulletin:

Live Link: https://e-camacho314.github.io/RCSS-Bulletin/
Github Repository: https://github.com/E-Camacho314/RCSS-Bulletin

General Instructions:
git clone https://github.com/E-Camacho314/RCSS-Bulletin
cd RCSS-Bulletin/main_application
npm install
npm run dev

Python Data Instructions:
pip install pandas
python3 RCSS-Bulletin/main_application/public/data/processor.py

Project Overview:

The RCSS-Bulletin is an interactive data visualization project exploring county-level results of U.S. presidential elections ranging from 2000 to 2024.

The project is intended to allow users to examine election data, specifically margins in an individual election and shifts between two elections.
This particularly assists in comparing results between elections and identifying shifts in voting patterns.

Visualizations:
The two main visualizations are the Election choropleth map and the Election Comparison choropleth map:

Election Choropleth Map: Users have the ability to choose from any of the listed elections to observe the results. Information about each candidate, their total votes, and the total major-party votes in this election are available at the top. 
Upon hovering over a county, individual county-level information is given regarding the vote counts and margin.

Election Comparison Choropleth Map: Users can choose from any two elections to see the shift from the first election to the second. Similarly to the visualization above information about each candidate, their total votes, and the total major-party votes are available at the top. Upon hovering over a county, individual county-level information is given regarding the vote counts, margins, and the shift from one election to another.

Data Sources:

MIT Election Lab: Used to obtain county-level results for all presidential elections from 2000 - 2024. This was the main data set used throughout the project. Link: https://electionlab.mit.edu/data#data

U.S. county geographic data: us-atlas TopoJSON file used to render the foundational map. Link: https://github.com/topojson/us-atlas

Wikimedia Commons: Used to obtain candidate portraits for the election information panel. Further information found in the Footer.

Methodology:

The initial csv data file was processed by a Python script using Pandas (a data analysis tool), to manipulate the original data into a usable JSON file.
The original data had individual records for each candidate, which were then filtered to remove third-party candidates, and then the remaining Democratic and Republican rows were merged into one record per county per election.
Afterwards, the script calculates the individual margins for each county via the formula below. From there, the file is split by election year.
During the rendering process, the comparison visualization completes an additional step by calculating the shift per county between the two chosen elections using the equation below.
Electoral margins are expressed as percentages, while changes between elections are expressed in percentage points.

Electoral Margin:

A positive margin indicates a Democratic advantage, while a negative margin indicates a Republican advantage. A margin of zero indicates an exact tie between the two parties. 
A net zero would be the result of a tie.

Margin = (D-R) / (D+R) x 100

Electoral Shift:

A positive shift indicates movement toward the Democratic Party, while a negative shift indicates movement toward the Republican Party. A shift of zero indicates no change in the county's electoral margin between the two elections.

Shift = Margin^E2 - Margin^E1

Limitations:

Alaska: The geographic dataset represents counties, while the election results available in the source use congressional districts for Alaska. Consequently, Alaska is not displayed in the county-level visualization.
Oglala Lakota County: This county's data is only available for the 2016 and 2020 elections. 
Prior and subsequent elections will only show a gray color and no data.
Third Party Candidates: The electoral margin calculation considers only Democratic and Republican votes. Third-party candidates are still present in the original dataset.
Geographic Boundaries: County boundaries and reporting conventions can change between election cycles, potentially affecting comparisons.
Aggregate Results: Changes in county-level margins do not necessarily indicate that individual voters changed their political preferences.
The TOTAL-mode issue: Some states in 2020 and 2024 had no TOTAL rows, only vote-mode breakdowns. This was detected during data verification as some elections showed vastly different vote totals compared to official sources. This was later investigated and solved.

Possible Expansion Ideas:

Senate and Congressional Election Maps
Midterm Elections
Add years prior to 2000
Election Forecasts based on prior trends and new data (likely polls)
Election Simulations

Technologies:

Python: Data Processing
Pandas: Cleaning, manipulating, and transforming the original MIT Election Lab dataset
JavaScript: Application functionality
React: Frontend development and interface
D3.js: Geographic visualization and interactions (Zoom, Tooltip)
TopoJSON: Geographic boundaries fed into the visualization
Vite: Development and build tooling
Git

Image Credits: Candidate portraits are sourced from Wikimedia Commons. Individual images are subject to the licenses listed below.

Creative Commons Attribution-ShareAlike 2.0 (CC BY-SA 2.0)

Joe Biden (2020): Photo by Gage Skidmore. Source. Licensed under CC BY-SA 2.0.

Hillary Clinton (2016): Photo by Gage Skidmore. Source. Licensed under CC BY-SA 2.0.

Donald Trump (2015): Photo by Michael Vadon. Source. Licensed under CC BY-SA 2.0.

Donald Trump (2023): Photo by Gage Skidmore. Source. Licensed under CC BY-SA 2.0.

Creative Commons Attribution 3.0 (CC BY 3.0)

Mitt Romney (2012): Photo by Gage Skidmore. Source. Licensed under CC BY 3.0.

Public Domain

The following portraits are credited to their respective U.S. federal government sources and are identified as public domain:

Barack Obama (2008): United States Senate.

John Kerry (2004): United States Senate.

Al Gore (2000): Executive Office of the President of the United States.

Kamala Harris (2024): Office of the Vice President of the United States.

John McCain (2008): United States Senate.

George W. Bush (2004): Photograph by Eric Draper, U.S. Department of Defense.

This is an independent, nonpartisan data visualization project and is not affiliated with or endorsed by any of the photographers or institutions credited above.