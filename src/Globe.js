import { useEffect, useRef, useState } from "react";
import { geoContains, geoDistance, geoOrthographic, geoPath } from "d3-geo";
import { select } from "d3-selection";
import { zoom } from "d3-zoom";
import { feature, mesh } from "topojson-client";
import coarse from "world-atlas/countries-110m.json";
import fine from "world-atlas/countries-50m.json";
import usa from "us-atlas/states-10m.json";

const visits = {
  "Australia": "",
  "Bahamas": "",
  "Brazil": "",
  "Canada": "",
  "Costa Rica": "",
  "Dominican Rep.": "",
  "Ecuador": "",
  "France": "",
  "Germany": "",
  "Greece": "",
  "Indonesia": "",
  "Italy": "",
  "Japan": "",
  "Mexico": "",
  "Morocco": "",
  "New Zealand": "",
  "Peru": "",
  "Portugal": "",
  "South Africa": "",
  "Spain": "",
  "United Kingdom": "",
  "United States of America": "",
  "Zambia": "",
  "Zimbabwe": "",
};

const parks = {
  "Acadia": [-68.21, 44.35],
  "Arches": [-109.57, 38.72],
  "Big Bend": [-103.25, 29.25],
  "Biscayne": [-80.21, 25.49],
  "Bryce Canyon": [-112.18, 37.57],
  "Canyonlands": [-109.88, 38.25],
  "Crater Lake": [-122.13, 42.94],
  "Denali": [-151.2, 63.3],
  "Everglades": [-80.93, 25.32],
  "Gateway Arch": [-90.19, 38.63],
  "Glacier": [-113.8, 48.7],
  "Grand Canyon": [-112.11, 36.1],
  "Grand Teton": [-110.73, 43.79],
  "Haleakalā": [-156.17, 20.72],
  "Indiana Dunes": [-87.05, 41.65],
  "Kenai Fjords": [-150.1, 59.8],
  "Mount Rainier": [-121.75, 46.85],
  "Olympic": [-123.5, 47.8],
  "Redwood": [-124.0, 41.3],
  "Rocky Mountain": [-105.7, 40.34],
  "Sequoia": [-118.68, 36.49],
  "Yellowstone": [-110.59, 44.6],
  "Yosemite": [-119.54, 37.87],
};

const tree = new Path2D("M0-8L5-1H2.5L6 5H1V8H-1V5H-6L-2.5-1H-5Z");
const states = mesh(usa, usa.objects.states, (a, b) => a !== b);
const tally = (list, total, name) => {
  const count = Object.keys(list).length;
  return count > 0 && <p className="count">{count} / {total} {name} · {Math.round((count / total) * 100)}%</p>;
};
const been = ({ properties }) => properties.name in visits;

const split = (country) => {
  if (country.properties.name !== "France") return country;
  const part = (name, test) => ({
    type: "Feature",
    properties: { name },
    geometry: { type: "MultiPolygon", coordinates: country.geometry.coordinates.filter(([[point]]) => test(point)) },
  });
  return [part("France", ([, y]) => y > 40), part("French Guiana", ([x]) => x > -55 && x < -51)];
};

const [low, high] = [coarse, fine].map((world) => {
  const features = feature(world, world.objects.countries).features.flatMap(split);
  return {
    features,
    land: feature(world, world.objects.land),
    borders: mesh(world, world.objects.countries, (a, b) => a !== b),
    visited: { type: "FeatureCollection", features: features.filter(been) },
  };
});

const Globe = () => {
  const ref = useRef();
  const [label, setLabel] = useState();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    const projection = geoOrthographic();
    const path = geoPath(projection, context);
    let view = { k: 1, x: 0, y: 0 };
    let spin = 60;
    let frame, width, height;

    const paint = (shape, fill, stroke) => {
      context.beginPath();
      shape ? path(shape) : context.arc(width / 2, height / 2, projection.scale(), 0, 2 * Math.PI);
      if (fill) { context.fillStyle = fill; context.fill(); }
      if (stroke) { context.strokeStyle = stroke; context.stroke(); }
    };

    const glow = (from, to, ...stops) => {
      const gradient = context.createRadialGradient(width / 2, height / 2, from, width / 2, height / 2, to);
      stops.forEach((color, i) => gradient.addColorStop(i / (stops.length - 1), color));
      return gradient;
    };

    const draw = ({ land, borders, visited }) => {
      const radius = Math.min(width, height) * 0.42;
      const degrees = (offset, size) => ((offset + ((view.k - 1) * size) / 2) / view.k / radius) * (180 / Math.PI);
      const r = radius * view.k;
      projection.translate([width / 2, height / 2]).scale(r)
        .rotate([spin + degrees(view.x, width), Math.max(-90, Math.min(90, -25 - degrees(view.y, height)))]);
      context.fillStyle = glow(r, r * 1.15, "#fff2", "#fff0");
      context.clearRect(0, 0, width, height);
      context.fillRect(0, 0, width, height);
      paint(null, "#050505");
      paint(land, "#262626", "#262626");
      paint(borders, null, "#4a4a4a");
      paint(null, glow(0, r, "#0000", "#0000", "#000a"));
      paint(visited, glow(0, r, "#fff", "#fff", "#999"), "#050505");
      paint(states, null, "#0003");
      const size = Math.min(2, (r / 350) ** 0.5);
      Object.values(parks).forEach((coordinates) => {
        const [x, y] = path.centroid({ type: "Point", coordinates });
        if (!x) return;
        context.save();
        context.translate(x, y);
        context.scale(size, size);
        context.lineWidth = 2;
        context.strokeStyle = "#fff";
        context.stroke(tree);
        context.fillStyle = "#050505";
        context.fill(tree);
        context.restore();
      });
    };

    const resize = () => {
      const ratio = window.devicePixelRatio;
      [width, height] = [window.innerWidth, window.innerHeight];
      [canvas.width, canvas.height] = [width * ratio, height * ratio];
      context.scale(ratio, ratio);
      context.lineJoin = "round";
      draw(high);
    };

    const turn = () => {
      spin += 0.1;
      draw(low);
      frame = requestAnimationFrame(turn);
    };

    const identify = ({ clientX: x, clientY: y }) => {
      const inside = Math.hypot(x - width / 2, y - height / 2) < projection.scale();
      const point = inside && projection.invert([x, y]);
      const away = (p) => geoDistance(parks[p], point) * projection.scale();
      const park = inside && Object.keys(parks).filter((p) => away(p) < 15).sort((a, b) => away(a) - away(b))[0];
      const name = park || (inside && high.features.find((f) => geoContains(f, point))?.properties.name);
      setLabel(name && { text: [name, visits[name]].filter(Boolean).join(" · "), been: park || name in visits, x, y });
    };

    select(canvas)
      .call(zoom().scaleExtent([1, 20])
        .on("start", () => cancelAnimationFrame(frame))
        .on("zoom", ({ transform }) => { view = transform; draw(low); })
        .on("end", () => draw(high)))
      .on("pointermove pointerdown", identify)
      .on("pointerleave", () => setLabel());
    window.addEventListener("resize", resize);
    resize();
    turn();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <canvas className="globe" ref={ref} />
      {tally(visits, 195, "countries")}
      {tally(parks, 63, "U.S. national parks")}
      {label && <span className={label.been ? "label been" : "label"} style={{ left: label.x, top: label.y }}>{label.text}</span>}
    </>
  );
};

export default Globe;
