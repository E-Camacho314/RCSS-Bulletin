import * as d3 from "d3";
import * as topojson from "topojson-client";
import { createTooltip, updateDualTooltip } from "./Tooltip";

export function drawMap(container, fileName1, fileName2) {
    const map = d3.select(container);

    map.selectAll("*").remove();

    
    var margin = { top: 10, left: 0, right: 0, bottom: 0},
    height = 700 - margin.top - margin.bottom,
    width = 1400 - margin.left - margin.right;

    var svg = d3.select("#map")
        .append("svg")
        .attr("height", height + margin.top + margin.bottom)
        .attr("width", width + margin.left + margin.right)
        .attr("transform", "translate(" + margin.left + "," + margin.top + ")")
        .call(d3.zoom().on("zoom", function (event) {
            svg.attr("transform", event.transform)
        }))
        .append("g")

    Promise.all([
        d3.json("/data/processed/counties-10m.json"),
        d3.json(fileName1),
        d3.json(fileName2)
    ])
    .then(([data, results1, results2]) => {

        const counties = topojson.feature(
            data,
            data.objects.counties
        ).features;
    
        const combined = counties.map(county => {
            const result1 = results1.find(result => result.county_fips === county.id);
            const result2 = results2.find(result => result.county_fips === county.id);
        
            if (!result1 || !result2) {
                return {
                    ...county,
                    election1: null,
                    election2: null,
                    shift: null
                };
            }
        
            return {
                ...county,
                election1: result1,
                election2: result2,
                shift: result2.electoral_margin - result1.electoral_margin
            };
        });

        ready(combined);
    
    }).catch(error => console.error(error));

    var projection = d3.geoAlbersUsa()
        .translate([ width / 2, height / 2])
        .scale(1000)

    var path = d3.geoPath()
        .projection(projection)

    function ready (combined) {

        console.log(combined)

        const shifts = combined.map(d => +d.shift);
        
        const range = {
            min: d3.min(shifts),
            max: d3.max(shifts)
        };

        const getColor = function(val) { 
            const intensity = Math.abs(val) / Math.abs(range.max);
            const lightness = 80 - (intensity * 48);

            if (val > 0) {
                return `hsl(210, 75%, ${lightness}%)`;
            }
            else if (val < 0) {

                return `hsl(0, 75%, ${lightness}%)`;
            }
            else {
                return "#e3e3e3";
            }
        }
        
        svg.selectAll()
            .data(combined)
            .enter().append("path")
            .attr("class", "county")
            .attr("d", path)
            .attr("fill", d => (d.shift === undefined ? "#e3e3e3" : (getColor(d.shift))))
        
        const tooltip = createTooltip(container);

        svg.selectAll("path")
            .on("mouseover", (event, d) => {
                updateDualTooltip(tooltip, event, d);
            })
            .on("mousemove", (event, d) => {
                updateDualTooltip(tooltip, event, d);
            })
            .on("mouseout", () => {
                tooltip.style("visibility", "hidden");
            });

    }
}