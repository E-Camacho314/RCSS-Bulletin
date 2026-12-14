import * as d3 from "d3";
import * as topojson from "topojson-client";
import { updateMap } from "./Map";

export function drawMap(container, fileName) {
    const map = d3.select(container);

    map.selectAll("*").remove();

    var margin = { top: 10, left: 0, right: 0, bottom: 0},
    height = 700 - margin.top - margin.bottom,
    width = 1400 - margin.left - margin.right;

    const svg = map.append("svg")
        .attr("id", "map-svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("height", height + margin.top + margin.bottom)
        .attr("width", width + margin.left + margin.right);

    const mapGroup = svg.append("g");

    const zoom = d3.zoom()
        .scaleExtent([1, 8])
        .on("zoom", function(event) {
            mapGroup.attr("transform", event.transform);
        });

    svg.call(zoom);
    
    function zoomIn() {
        svg.transition().call(zoom.scaleBy, 1.5);
    }
    
    function zoomOut() {
        svg.transition().call(zoom.scaleBy, 0.75);
    }

    Promise.all([
        d3.json("/data/processed/counties-10m.json"),
        d3.json(fileName)
    ])
    .then(([data, results]) => {

        const counties = topojson.feature(
            data,
            data.objects.counties
        ).features;
    
        const combined = counties.map(county => ({
            ...county,
            ...results.find(result => result.county_fips === county.id)
        }));

        var projection = d3.geoAlbersUsa()
        .translate([ width / 2, height / 2])
        .scale(1000);

        var path = d3.geoPath()
            .projection(projection);

        updateMap(mapGroup, path, container, width, combined);
    
    }).catch(error => console.error(error));

    return {zoomIn, zoomOut};
}

