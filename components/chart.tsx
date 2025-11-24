"use client";

import React, { useEffect, useRef } from "react";
import * as d3 from "d3";
import { MediaSource } from "@/types/mediasource";

interface Props {
  data: MediaSource[];
}

export default function MediaBiasChart({ data }: Props) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  const zoomTransformRef = useRef<d3.ZoomTransform>(d3.zoomIdentity);

  // ---- PRELOAD AN IMAGE (async, not blocking UI) ----
  function loadImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = url;
      img.onload = () => resolve(img);
      img.onerror = () => resolve(img); // still resolve on error
    });
  }

  // ---- GET INITIALS ("New York Times" → "NY") ----
  function getInitials(name: string) {
    const parts = name.split(" ");
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
  }

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    const tooltip = d3.select(tooltipRef.current);
    svg.selectAll("*").remove();

    const width = svg.node()?.clientWidth || 800;
    const height = svg.node()?.clientHeight || 600;

    const margin = { top: 20, right: 30, bottom: 40, left: 50 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const chart = svg
      .append("g")
      .attr("transform", `translate(${margin.left}, ${margin.top})`);

    const xScale = d3.scaleLinear().domain([-42, 42]).range([0, innerWidth]);
    const yScale = d3.scaleLinear().domain([0, 64]).range([innerHeight, 0]);

    const xAxisGroup = chart
      .append("g")
      .attr("transform", `translate(0, ${innerHeight})`);
    const yAxisGroup = chart.append("g");

    const xAxis = d3.axisBottom(xScale).ticks(10);
    const yAxis = d3.axisLeft(yScale).ticks(10);

    xAxisGroup.call(xAxis);
    yAxisGroup.call(yAxis);

    // Axis labels
    chart
      .append("text")
      .attr("x", innerWidth / 2)
      .attr("y", innerHeight + 35)
      .attr("text-anchor", "middle")
      .attr("fill", "white")
      .style("font-size", "14px")
      .text("Political Bias (Left → Right)");

    chart
      .append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -innerHeight / 2)
      .attr("y", -38)
      .attr("text-anchor", "middle")
      .attr("fill", "white")
      .style("font-size", "14px")
      .text("Reliability");

    // clip area
    svg
      .append("defs")
      .append("clipPath")
      .attr("id", "chart-area-clip")
      .append("rect")
      .attr("width", innerWidth)
      .attr("height", innerHeight);

    const scatter = chart.append("g").attr("clip-path", "url(#chart-area-clip)");

    // ---- POINT GROUP ----
    const points = scatter
      .selectAll("g.media-point")
      .data(data)
      .enter()
      .append("g")
      .attr("class", "media-point")
      .attr(
        "transform",
        (d) => `translate(${xScale(d.bias)}, ${yScale(d.reliability)})`
      )
      .style("cursor", "pointer");

    // Circle behind
    points
      .append("circle")
      .attr("r", 20)
      .attr("fill", "white")
      .attr("stroke", "#60a5fa")
      .attr("stroke-width", 1.5)
      .style("filter", "drop-shadow(0 2px 4px rgba(0,0,0,0.3))");

    // ---- INITIALS (VISIBLE IMMEDIATELY) ----
    points
      .append("text")
      .attr("class", "media-initial")
      .text((d) => getInitials(d.name))
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .attr("fill", "#1e3a8a")
      .style("font-size", "12px")
      .style("font-weight", "800")
      .style("font-family", "Inter, sans-serif");

    // ---- EMPTY IMAGE HOLDER (hidden initially) ----
    const logos = points
      .append("image")
      .attr("width", 28)
      .attr("height", 28)
      .attr("x", -14)
      .attr("y", -14)
      .attr("clip-path", "circle(14px)")
      .style("opacity", 0)
      .style("pointer-events", "none");

    // ---- LOAD LOGOS ASYNCHRONOUSLY ----
    data.forEach((d, i) => {
      loadImage(d.logo).then(() => {
        const logoNode = logos.nodes()[i];
        const initialsNode = points.select(".media-initial").nodes()[i];

        d3.select(logoNode)
          .attr("href", d.logo)
          .transition()
          .duration(250)
          .style("opacity", 1);

        // Fade-out initials once logo loads
        d3.select(initialsNode)
          .transition()
          .duration(250)
          .style("opacity", 0);
      });
    });

    // ---- Tooltip ----
    points
      .on("mouseover", function (event, d) {
        d3.select(this).select("circle").transition().duration(150).attr("r", 22);

        tooltip
          .style("opacity", 1)
          .html(`
            <div style="padding:6px">
              <strong>${d.name}</strong><br/>
              Bias: ${d.bias}<br/>
              Reliability: ${d.reliability}
            </div>
          `);
      })
      .on("mousemove", (event) => {
        tooltip
          .style("left", event.pageX + 15 + "px")
          .style("top", event.pageY - 20 + "px");
      })
      .on("mouseout", function () {
        d3.select(this).select("circle").transition().duration(150).attr("r", 18);
        tooltip.style("opacity", 0);
      });

    // ---- Zoom ----
    const zoomBehavior = d3
      .zoom()
      .scaleExtent([0.5, 8])
      .on("zoom", (event) => {
        const transform = event.transform;
        zoomTransformRef.current = transform;

        const newX = transform.rescaleX(xScale);
        const newY = transform.rescaleY(yScale);

        xAxisGroup.call(xAxis.scale(newX));
        yAxisGroup.call(yAxis.scale(newY));

        scatter
          .selectAll("g.media-point")
          .attr(
            "transform",
            (d: any) => `translate(${newX(d.bias)}, ${newY(d.reliability)})`
          );
      });

    svg.call(zoomBehavior);
    svg.call(zoomBehavior.transform, zoomTransformRef.current);

    // ---- Drag ----
    const dragBehavior = d3
      .drag()
      .on("start", function (event) {
        if (event.sourceEvent.buttons !== 2) return;
        d3.select(this).classed("dragging", true);
      })
      .on("drag", function (event) {
        const tr = zoomTransformRef.current;

        const newX = tr.invertX(event.x + margin.left);
        const newY = tr.invertY(event.y + margin.top);

        d3.select(this).attr("transform", `translate(${newX}, ${newY})`);
      })
      .on("end", function () {
        d3.select(this).classed("dragging", false);
      });

    points.call(dragBehavior);

    svg.on("contextmenu", (event) => event.preventDefault());
  }, [data]);

  return (
    <>
      <svg ref={svgRef} className="w-full h-full  text-white"></svg>

      <div
        ref={tooltipRef}
        className="absolute text-white opacity-0 pointer-events-none border rounded-lg border-cyan-400/50 px-4 py-3 bg-blue-900/80 backdrop-blur-xs"
        style={{
          fontSize: "13px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          transition: "opacity 0.15s ease",
          zIndex: 20,
        }}
      ></div>
    </>
  );
}
