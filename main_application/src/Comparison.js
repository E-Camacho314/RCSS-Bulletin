import * as d3 from "d3";
import * as topojson from "topojson-client";
import { createTooltip, updateDualTooltip } from "./Tooltip";
import { createLegend } from "./Legend";

export function drawMap(container, fileName1, fileName2) {
    const map = d3.select(container);

    map.selectAll("*").remove();

    var margin = { top: 10, left: 0, right: 0, bottom: 0},
    height = 700 - margin.top - margin.bottom,
    width = 1400 - margin.left - margin.right;

    const svg = map.append("svg")
        .attr("id", "map-svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("preserveAspectRatio", "xMidYMid meet");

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

    function ready (combined) {

        console.log(combined)

        const projection = d3.geoAlbersUsa()
            .fitExtent(
                [[30, 20], [width - 30, height - 20]],
                {
                    type: "FeatureCollection",
                    features: combined
                }
            );

        var path = d3.geoPath()
            .projection(projection)

        const shifts = combined.map(d => +d.shift);
        
        const range = {
            min: d3.min(shifts),
            max: d3.max(shifts)
        };

        const getColor = function(val) { 
            const maxAbs = Math.max(Math.abs(range.min), Math.abs(range.max));
            const intensity = Math.min(Math.abs(val) / maxAbs, 1);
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
        
        mapGroup.selectAll()
            .data(combined)
            .enter().append("path")
            .attr("class", "county")
            .attr("d", path)
            .attr("fill", d => (d.shift === undefined ? "#e3e3e3" : (getColor(d.shift))))
        
        const tooltip = createTooltip(container);

        mapGroup.selectAll("path")
            .on("mouseover", (event, d) => {
                updateDualTooltip(tooltip, event, d);
            })
            .on("mousemove", (event, d) => {
                updateDualTooltip(tooltip, event, d);
            })
            .on("mouseout", () => {
                tooltip.style("visibility", "hidden");
            });

        const legend = createLegend(svg, width, range, getColor, true);

        svg.append(legend);
    }

    return {zoomIn, zoomOut};
}