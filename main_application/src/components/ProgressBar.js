import * as d3 from "d3";

export function drawBar(container, demVotes, repVotes, totalVotes) {
    const bar = d3.select(container);

    bar.selectAll("*").remove();

    const barHeight = 25;
    const height = 25;

    const width = container.clientWidth;

    const demShare = demVotes / totalVotes;
    const repShare = repVotes / totalVotes;

    const demWidth = width * demShare;
    const repWidth = width * repShare;

    var svg = d3.select(container)
        .append("svg")
        .attr("width", width)
        .attr("height", height)

    svg.append("rect")
        .attr("x", 0)
        .attr("y", 0)
        .attr("width", width)
        .attr("height", height)
        .attr("rx", 6)
        .attr("fill", "#e3e3e3");

    const demBar = svg.append("rect")
        .attr("x", 0)
        .attr("y", 0)
        .attr("width", demWidth)
        .attr("height", height)
        .attr("rx", 6)
        .attr("fill", "hsl(197, 98%, 50%)")
        .transition()
        .duration(600)
        .attr("width", demWidth);

    const repBar = svg.append("rect")
        .attr("x", demWidth)
        .attr("y", 0)
        .attr("width", repWidth)
        .attr("height", height)
        .attr("rx", 6)
        .attr("fill", "hsl(2, 100%, 50%)")
        .transition()
        .duration(60)
        .attr("width", repWidth);  

    svg.append("line")
        .attr("x1", width / 2)
        .attr("x2", width / 2)
        .attr("y1", 0)
        .attr("y2", barHeight)
        .attr("stroke", "#000")
        .attr("stroke-width", 2);
}