import * as d3 from "d3";
import "./Tooltip.css";

export function createTooltip(container) {
    const tooltip = d3.select(container)
        .append("div")
        .attr("class", "tooltip")
        .style("position", "absolute")
        .style("visibility", "hidden")
        .style("pointer-events", "none")
        .style("background-color", "white")
        .style("border", "solid")
        .style("border-width", "1px")
        .style("border-radius", "5px")
        .style("padding", "10px");

    return tooltip;
}

export function updateTooltip(tooltip, event, d) {
    if(!d.county_fips || !d.electoral_margin){
        tooltip
            .style("visibility", "visible")
            .style("top", `${event.pageY - 28}px`)
            .style("left", `${event.pageX + 12}px`)
            .html(`
                <h3>${d.properties.name}</h3>
                <p>Election results unavailable</p>
                <p>Alaska results are reported by state legislative district
                rather than county-equivalent geography and makes the data incompatible with the current map.</p>
            `);
    }
    else{
        tooltip
            .style("visibility", "visible")
            .style("top", `${event.pageY - 28}px`)
            .style("left", `${event.pageX + 12}px`)
            .html(`
                <h3>${d.county_name}</h3>
                <div id="info">
                    <div id="demcandidate">
                        <p>Democratic Candidate: ${d.dem_candidate}</p>
                        <p>Democratic votes: ${d.dem_votes.toLocaleString()}</p>
                    </div>
                    <div id="repcandidate">
                        <p>Republican Candidate: ${d.rep_candidate}</p>
                        <p>Republican votes: ${d.rep_votes.toLocaleString()}</p>
                    </div>
                </div>
                <p>Vote Margin: ${d.electoral_margin}</p>
            `);
    }
}

export function updateDualTooltip(tooltip, event, d) {
    if(!d.election1 || !d.election2){
        tooltip
            .style("visibility", "visible")
            .style("top", `${event.pageY - 28}px`)
            .style("left", `${event.pageX + 12}px`)
            .html(`
                <h3>${d.properties.name}</h3>
                <p>Election results unavailable</p>
                <p>Alaska results are reported by state legislative district
                rather than county-equivalent geography and makes the data incompatible with the current map.</p>
            `);
    }
    else{
        const e = d.election1;
        const f = d.election2;
        tooltip
            .style("visibility", "visible")
            .style("top", `${event.pageY - 28}px`)
            .style("left", `${event.pageX + 12}px`)
            .html(`
                <h3>${e.county_name}</h3>
                <div id="election">
                    <div id="info">
                        <div id="demcandidate">
                            <p>Democratic Candidate: ${e.dem_candidate}</p>
                            <p>Democratic votes: ${e.dem_votes.toLocaleString()}</p>
                        </div>
                        <div id="repcandidate">
                            <p>Republican Candidate: ${e.rep_candidate}</p>
                            <p>Republican votes: ${e.rep_votes.toLocaleString()}</p>
                        </div>
                    </div>
                    <p>Vote Margin: ${e.electoral_margin}</p>
                </div>
                <div id="election">
                    <div id="info">
                        <div id="demcandidate">
                            <p>Democratic Candidate: ${f.dem_candidate}</p>
                            <p>Democratic votes: ${f.dem_votes.toLocaleString()}</p>
                        </div>
                        <div id="repcandidate">
                            <p>Republican Candidate: ${f.rep_candidate}</p>
                            <p>Republican votes: ${f.rep_votes.toLocaleString()}</p>
                        </div>
                    </div>
                    <p>Vote Margin: ${f.electoral_margin}</p>
                </div>
                <p>Shift: ${d.shift}</p>
            `);
    }
}