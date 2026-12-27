import { useState } from "react";
import { Link } from "react-router-dom";

const points = [
  ["N", "Projects", "/Projects", 0, -75],
  ["E", "Energy", "/Energy", 80, 0],
  ["S", "About", "/AboutMe", 0, 75],
  ["W", "Wander", "/Wander", -80, 0],
];

const Compass = () => {
  const [angle, setAngle] = useState();
  const active = (Math.round(angle / 90) + 4) % 4;
  const follow = ({ clientX, clientY }) =>
    setAngle((Math.atan2(clientX - window.innerWidth / 2, window.innerHeight / 2 - clientY) * 180) / Math.PI);

  return (
    <main className="compass" onPointerMove={follow} onPointerDown={follow}>
      <svg className={angle === undefined ? "" : "aimed"} viewBox="-100 -100 200 200">
        <circle className="ticks" r="49" pathLength="360" />
        <circle className="ticks major" r="48" pathLength="360" />
        {[45, 135, 225, 315].map((r) => (
          <g key={r} transform={`rotate(${r})`}>
            <path d="M0 0V-42L-6-14Z" />
            <path className="light" d="M0 0V-42L6-14Z" />
          </g>
        ))}
        {points.map(([letter, name, path, x, y], i) => (
          <Link key={name} to={path} aria-label={name} onFocus={() => setAngle(i * 90)}>
            <path className="area" d="M0 0-999-999H999Z" transform={`rotate(${i * 90})`} />
            <g className={i === active ? "active" : ""}>
              <g transform={`rotate(${i * 90})`}>
                <path d="M0 0V-61L-10-10Z" />
                <path className="light" d="M0 0V-61L10-10Z" />
              </g>
              <text className="letter" x={x} y={y - 1}>{letter}</text>
              <text x={x} y={y + 7}>{name}</text>
            </g>
          </Link>
        ))}
      </svg>
      <svg className="needle" viewBox="-100 -100 200 200" style={{ transform: `rotate(${angle ?? 45}deg)` }}>
        <path fill="#fff" d="M0 0V-56L-3.5 0Z" />
        <path fill="#bbb" d="M0 0V-56L3.5 0Z" />
        <path fill="#777" d="M0 0V56L-3.5 0Z" />
        <path fill="#555" d="M0 0V56L3.5 0Z" />
        <circle fill="#0a0a0a" r="4" />
        <circle fill="#fff" r="1" />
      </svg>
    </main>
  );
};

export default Compass;
