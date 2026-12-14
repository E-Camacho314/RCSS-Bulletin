import React from 'react';
import './Footer.css';

function Footer() {
    return (
      <header className="footer1">
        <div id="footer">
            <img src="/RCSSBulletin Logo.png" alt="RCSS Bulletin Logo"></img>
            <p>Data: [MIT Election Lab] — County Presidential Election Returns, 2000–2024.</p>
            <p>Geographic data: [https://github.com/topojson/us-atlas].</p>
            <p>An independent data visualization project. Built with React, Pandas, D3.js, JavaScript, Html, and Python.</p>
            <div id="attributions">
                Image Credits:
                <div>
                    Candidate portraits are sourced from Wikimedia Commons. Individual images are subject to the licenses listed below.
                </div>
                <div>
                    Creative Commons Attribution-ShareAlike 2.0 (CC BY-SA 2.0)

                    Joe Biden (2020): Photo by Gage Skidmore. Source. Licensed under CC BY-SA 2.0.

                    Hillary Clinton (2016): Photo by Gage Skidmore. Source. Licensed under CC BY-SA 2.0.

                    Donald Trump (2015): Photo by Michael Vadon. Source. Licensed under CC BY-SA 2.0.

                    Donald Trump (2023): Photo by Gage Skidmore. Source. Licensed under CC BY-SA 2.0.
                </div>
                <div>
                    Creative Commons Attribution 3.0 (CC BY 3.0)

                    Mitt Romney (2012): Photo by Gage Skidmore. Source. Licensed under CC BY 3.0.
                </div>
                <div>
                    Public Domain

                    The following portraits are credited to their respective U.S. federal government sources and are identified as public domain:

                    Barack Obama (2008): United States Senate. Source.

                    John Kerry (2004): United States Senate. Source.

                    Al Gore (2000): Executive Office of the President of the United States. Source.

                    Kamala Harris (2024): Office of the Vice President of the United States. Source.

                    John McCain (2008): United States Senate. Source.

                    George W. Bush (2004): Photograph by Eric Draper, U.S. Department of Defense. Source.
                </div>
                This is an independent, nonpartisan data visualization project and is not affiliated with or endorsed by any of the photographers or institutions credited above.
            </div>
        </div>
      </header>
    );
  }
  
export default Footer;