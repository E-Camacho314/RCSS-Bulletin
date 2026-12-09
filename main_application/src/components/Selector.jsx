
export default function Selector({selected, onChange}) {
    return (
       <label>
        Choose an Election: {''}
        <select
            value={selected}
            onChange={(e) => onChange(e.target.value)}
        >
            <option value='/data/processed/county_results_2000.json'>2000 Election</option>
            <option value='/data/processed/county_results_2004.json'>2004 Election</option>
            <option value='/data/processed/county_results_2008.json'>2008 Election</option>
            <option value='/data/processed/county_results_2012.json'>2012 Election</option>
            <option value='/data/processed/county_results_2016.json'>2016 Election</option>
            <option value='/data/processed/county_results_2020.json'>2020 Election</option>
            <option value='/data/processed/county_results_2024.json'>2024 Election</option>
        </select>
       </label> 
    );
}