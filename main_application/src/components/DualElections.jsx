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

function DualElectionInfo({ fileName1, fileName2 }) {
    const [demCandidate1, setDemCandidate1] = useState("");
    const [repCandidate1, setRepCandidate1] = useState("");
    const demPicture1 = candidates.find(candidate => candidate.name === demCandidate1)?.picture;
    const repPicture1 = candidates.find(candidate => candidate.name === repCandidate1)?.picture;
    const [totalVotes1, setTotalVotes1] = useState("");
    const [demVotes1, setDemVotes1] = useState("");
    const [repVotes1, setRepVotes1] = useState("");

    const [demCandidate2, setDemCandidate2] = useState("");
    const [repCandidate2, setRepCandidate2] = useState("");
    const demPicture2 = candidates.find(candidate => candidate.name === demCandidate2)?.picture;
    const repPicture2 = candidates.find(candidate => candidate.name === repCandidate2)?.picture;
    const [totalVotes2, setTotalVotes2] = useState("");
    const [demVotes2, setDemVotes2] = useState("");
    const [repVotes2, setRepVotes2] = useState("");

    useEffect(() => {
        Promise.all([
            d3.json(fileName1),
            d3.json(fileName2)
        ])
        .then(([results1, results2]) => {
    
            setDemCandidate1(results1[0].dem_candidate);
            setRepCandidate1(results1[0].rep_candidate);
            setTotalVotes1(results1.reduce((sum, curr) => sum + Number(curr.total_major_party_votes), 0));
            setRepVotes1(results1.reduce((sum, curr) => sum + Number(curr.rep_votes), 0));
            setDemVotes1(results1.reduce((sum, curr) => sum + Number(curr.dem_votes), 0));

            setDemCandidate2(results2[0].dem_candidate);
            setRepCandidate2(results2[0].rep_candidate);
            setTotalVotes2(results2.reduce((sum, curr) => sum + Number(curr.total_major_party_votes), 0));
            setRepVotes2(results2.reduce((sum, curr) => sum + Number(curr.rep_votes), 0));
            setDemVotes2(results2.reduce((sum, curr) => sum + Number(curr.dem_votes), 0));
        
        }).catch(error => console.error(error));
    }, [fileName1, fileName2]);

    const barRef1 = useRef(null)

    const barRef2 = useRef(null)

    useEffect(() => {
        if (totalVotes1 > 0) {
            drawBar(barRef1.current, 350, demVotes1, repVotes1, totalVotes1);
        }
    }, [demVotes1, repVotes1, totalVotes1]);

    useEffect(() => {
        if (totalVotes2 > 0) {
            drawBar(barRef2.current, 350, demVotes2, repVotes2, totalVotes2);
        }
    }, [demVotes2, repVotes2, totalVotes2]);
    
    return (
        <div id="DualElectionInfo">
            <div id="Election">
                <div id="info">
                    <div id="democratic">
                        <img src={demPicture1} alt={demCandidate1} />
                        <h3>{demCandidate1}</h3>
                        <p>{demVotes1.toLocaleString()} votes</p>
                    </div>
                    <div id="republican">
                        <img src={repPicture1} alt={repCandidate1} />
                        <h3>{repCandidate1}</h3>
                        <p>{repVotes1.toLocaleString()} votes</p>
                    </div>
                </div>
                <div id="totalVotes">
                    Total Major Party Votes: {totalVotes1}
                </div>
                <div id="progressBar1" ref={barRef1}></div>
            </div>
            <div id="Election">
                <div id="info">
                    <div id="democratic">
                        <img src={demPicture2} alt={demCandidate2} />
                        <h3>{demCandidate2}</h3>
                        <p>{demVotes2.toLocaleString()} votes</p>
                    </div>
                    <div id="republican">
                        <img src={repPicture2} alt={repCandidate2} />
                        <h3>{repCandidate2}</h3>
                        <p>{repVotes2.toLocaleString()} votes</p>
                    </div>
                </div>
                <div id="totalVotes">
                    Total Major Party Votes: {totalVotes2}
                </div>
                <div id="progressBar2" ref={barRef2}></div>
            </div>
        </div>
    );
  }
  
export default DualElectionInfo;