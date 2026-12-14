import * as d3 from "d3";

export function createLegend(svg, width, range, getColor, isComparison){
    
    const defs = svg.append("defs");

    const gradient = defs.append("linearGradient")
        .attr("id", "legend-gradient")
        .attr("x1", "0%")
        .attr("x2", "100%")
        .attr("y1", "0%")
        .attr("y2", "0%");
    
    gradient.append("stop")
        .attr("offset", "0%")
        .attr("stop-color", getColor(range.max));

    gradient.append("stop")
        .attr("offset", "25%")
        .attr("stop-color", getColor(range.max / 2));

    gradient.append("stop")
        .attr("offset", "50%")
        .attr("stop-color", "#e3e3e3");

    gradient.append("stop")
        .attr("offset", "75%")
        .attr("stop-color", getColor(range.min / 2));

    gradient.append("stop")
        .attr("offset", "100%")
        .attr("stop-color", getColor(range.min));

    const legend = svg.append("g")
        .attr("class", "small-legend")
        .attr("transform", `translate(${(width - 500) / 2}, 50)`);

    legend.append("rect")
        .attr("width", 500)
        .attr("height", 15)
        .attr("rx", 2)
        .attr("fill", "url(#legend-gradient)");

    legend.append("text")
        .attr("x", 0)
        .attr("y", -8)
        .style("font-size", "11px")
        .text( isComparison ? "Democratic Shift" : "Democrat");

    legend.append("text")
        .attr("x", 500)
        .attr("y", -8)
        .attr("text-anchor", "end")
        .style("font-size", "11px")
        .text( isComparison ? "Republican Shift" : "Republican");

    legend.append("text")
        .attr("x", 250)
        .attr("y", -8)
        .attr("text-anchor", "middle")
        .style("font-size", "11px")
        .text( isComparison ? "Electoral Shift from Election 1 to Election 2" : "Electoral Margin");

    const legendScale = d3.scaleLinear()
        .domain([range.max, range.min])
        .range([0, 500]);

    const legendAxis = d3.axisBottom(legendScale)
        .ticks(10);

    legend.append("g")
        .attr("transform", "translate(0, 15)")
        .call(legendAxis);
}