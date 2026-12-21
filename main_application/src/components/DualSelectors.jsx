import './Selector.css';

const elections = [
    { year: 2000, file: "/data/processed/county_results_2000.json" },
    { year: 2004, file: "/data/processed/county_results_2004.json" },
    { year: 2008, file: "/data/processed/county_results_2008.json" },
    { year: 2012, file: "/data/processed/county_results_2012.json" },
    { year: 2016, file: "/data/processed/county_results_2016.json" },
    { year: 2020, file: "/data/processed/county_results_2020.json" },
    { year: 2024, file: "/data/processed/county_results_2024.json" }
];

export default function DualSelector({selected1, selected2, onChange1, onChange2}) {

    return (
       <div id="button-container">
            <div id="groups" >
                {elections.map(election => (
                    <button
                        key={election.year}
                        className={selected1 === election.file ? "selected" : ""}
                        disabled={selected2 === election.file}
                        onClick={() => onChange1(election.file)}
                    >
                        {election.year}
                    </button>
                ))}
            </div>
            <div id="groups" >
                {elections.map(election => (
                    <button
                        key={election.year}
                        className={selected2 === election.file ? "selected" : ""}
                        disabled={selected1 === election.file}
                        onClick={() => onChange2(election.file)}
                    >
                        {election.year}
                    </button>
                ))}
            </div>
       </div> 
    );
}