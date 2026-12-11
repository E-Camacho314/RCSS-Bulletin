import * as d3 from "d3";
import * as topojson from "topojson-client";

export function drawMap(container, fileName) {
    const map = d3.select(container);

    map.selectAll("*").remove();

    
    var margin = { top: 10, left: 0, right: 0, bottom: 0},
    height = 550 - margin.top - margin.bottom,
    width = 800 - margin.left - margin.right;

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


        const missing = combined.filter(d =>
            d.electoral_margin == null || !Number.isFinite(+d.electoral_margin)
        );
        
        console.log("Counties without valid margins:", missing.length);
        console.log(missing.map(d => ({
            id: d.id,
            name: d.properties.name,
            margin: d.electoral_margin
        })));

        const alaskaMap = counties.filter(d => d.id.startsWith("02"));

        const alaskaResults = results.filter(d =>
            String(d.county_fips).padStart(5, "0").startsWith("02")
        );

        console.log("Map FIPS:");
        console.log(alaskaMap);

        console.log("Election FIPS:");
        console.log(alaskaResults);

        ready(combined);
    
    }).catch(error => console.error(error));

    var projection = d3.geoAlbersUsa()
        .translate([ width / 2, height / 2])
        .scale(1000)

    var path = d3.geoPath()
        .projection(projection)

    function ready (combined) {

        console.log(combined)

        const margins = combined.map(d => +d.electoral_margin);
        
        const range = {
            min: d3.min(margins),
            max: d3.max(margins)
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
            else if (val == 0) {
                return "#eee";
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
            .attr("fill", d => (d.electoral_margin === undefined ? "#e3e3e3" : (getColor(d.electoral_margin))))

    }
}

