import { useEffect, useState, useRef } from 'react';
import * as d3 from "d3";
import './ElectionInfo.css';
import { drawBar } from './ProgressBar';

const candidates = [
    { name: "KAMALA D HARRIS", picture: "/Kamala_Harris_Oval.png" },
    { name: "JOSEPH R BIDEN JR", picture: "/Joe_Biden_Oval.png" },
    { name: "HILLARY CLINTON", picture: "/D16_Oval.png" },
    { name: "BARACK OBAMA", picture: "/DP2012.png" },
    { name: "JOHN KERRY", picture: "/DP2004.png" },
    { name: "AL GORE", picture: "/DP2000.png" },
    { name: "DONALD J TRUMP", picture: "/Trump_Oval_2023.png" },
    { name: "DONALD TRUMP", picture: "/Trump_Oval.png" },
    { name: "MITT ROMNEY", picture: "/RP2012.png" },
    { name: "JOHN MCCAIN", picture: "/RP2008.png" },
    { name: "GEORGE W. BUSH", picture: "/RP2004.png" }
];

function ElectionInfo({ fileName }) {
    const [demCandidate, setDemCandidate] = useState("");
    const [repCandidate, setRepCandidate] = useState("");
    const demPicture = candidates.find(candidate => candidate.name === demCandidate)?.picture;
    const repPicture = candidates.find(candidate => candidate.name === repCandidate)?.picture;
    const [totalVotes, setTotalVotes] = useState("");
    const [demVotes, setDemVotes] = useState("");
    const [repVotes, setRepVotes] = useState("");

    useEffect(() => {
        d3.json(fileName)
            .then(results => {
                console.log(results);
                setDemCandidate(results[0].dem_candidate);
                setRepCandidate(results[0].rep_candidate);
                setTotalVotes(results.reduce((sum, curr) => sum + Number(curr.total_major_party_votes), 0));
                setRepVotes(results.reduce((sum, curr) => sum + Number(curr.rep_votes), 0));
                setDemVotes(results.reduce((sum, curr) => sum + Number(curr.dem_votes), 0));
            })
            .catch(error => console.error(error));
    }, [fileName]);

    const barRef = useRef(null)

    useEffect(() => {
        if (totalVotes > 0) {
            drawBar(barRef.current, 700, demVotes, repVotes, totalVotes);
        }
    }, [demVotes, repVotes, totalVotes]);
    
    return (
        <div id="ElectionInfo">
            <div id="info">
                <div id="democratic">
                    <img src={demPicture} alt={demCandidate} />
                    <h3>{demCandidate}</h3>
                    <p>{demVotes.toLocaleString()} votes</p>
                </div>
                <div id="republican">
                    <img src={repPicture} alt={repCandidate} />
                    <h3>{repCandidate}</h3>
                    <p>{repVotes.toLocaleString()} votes</p>
                </div>
            </div>
            <div id="totalVotes">
                Total Major Party Votes: {totalVotes}
            </div>
            <div id="progressBar" ref={barRef}></div>
        </div>
    );
  }
  
export default ElectionInfo;