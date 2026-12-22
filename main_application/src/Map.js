import { createTooltip, updateTooltip } from "./Tooltip";
import { createLegend } from "./Legend";
import * as d3 from "d3";

export function updateMap(outersvg, innersvg, path, container, width, combined) {

    console.log(combined)

    const margins = combined.map(d => +d.electoral_margin);
    
    const range = {
        min: d3.min(margins),
        max: d3.max(margins)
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
        else if (val == 0) {
            return "#eee";
        }
        else {
            return "#e3e3e3";
        }
    }
    
    innersvg.selectAll()
        .data(combined)
        .enter().append("path")
        .attr("class", "county")
        .attr("d", path)
        .transition()
        .duration(1500)
        .attr("fill", d => (d.electoral_margin === undefined ? "#e3e3e3" : (getColor(d.electoral_margin))))

    const tooltip = createTooltip(container);

    innersvg.selectAll("path")
        .on("mouseover", (event, d) => {
            updateTooltip(tooltip, event, d);
        })
        .on("mousemove", (event, d) => {
            updateTooltip(tooltip, event, d);
        })
        .on("mouseout", () => {
            tooltip.style("visibility", "hidden");
        });
    
    const legend = createLegend(outersvg, width, range, getColor, false);

    outersvg.append(legend);
}