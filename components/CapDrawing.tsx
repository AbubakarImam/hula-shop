import { useId } from "react";
import type { Cap, Motif } from "@/data/caps";

// Stand-in drawing. Once every cap has a photo you can delete this file
// and the line that uses it in CapPicture.tsx.

// Rounded so the server and the browser produce exactly the same numbers.
const round = (n: number) => Math.round(n * 100) / 100;

// The curve around the cap at a given depth (0 = top, 1 = bottom).
const ring = (depth: number) => ({ y: 80 + 170 * depth, rx: 130 + 20 * depth, ry: 34 + 6 * depth });

function Line({ depth, color, width }: { depth: number; color: string; width: number }) {
  const { y, rx, ry } = ring(depth);
  return (
    <path
      d={`M${round(200 - rx)} ${round(y)}A${round(rx)} ${round(ry)} 0 0 0 ${round(200 + rx)} ${round(y)}`}
      fill="none" stroke={color} strokeWidth={width}
    />
  );
}

function Stitch({ kind, a, b }: { kind: Motif; a: string; b: string }) {
  const outline = { fill: "none", stroke: a, strokeWidth: 5 };
  switch (kind) {
    case "zig":
      return <path d="M-12 9L0 -9L12 9" {...outline} />;
    case "dot":
      return <><circle r="7" fill={a} /><circle r="2.6" fill={b} /></>;
    case "arch":
      return <><path d="M-19 26V0A19 24 0 0 1 19 0V26M-9 26V4A9 13 0 0 1 9 4V26" {...outline} /><circle cy="-34" r="4" fill={b} /></>;
    case "diamond":
      return <><path d="M0 -32L20 0L0 32L-20 0Z" {...outline} /><path d="M0 -15L10 0L0 15L-10 0Z" fill={b} /></>;
    case "star":
      return <><path d="M0 -30L6 -10L21 -21L12 -5L25 0L12 5L21 21L6 10L0 30L-6 10L-21 21L-12 5L-25 0L-12 -5L-21 -21L-6 -10Z" fill={a} /><circle r="6" fill={b} /></>;
  }
}

// One row of stitches, squeezed towards the edges so the cap looks round.
function Row({ kind, depth, each, a, b }: { kind: Motif; depth: number; each: number; a: string; b: string }) {
  const { y, rx, ry } = ring(depth);
  return Array.from({ length: each * 2 + 1 }, (_, n) => {
    const angle = ((n - each) / (each + 0.5)) * (Math.PI / 2);
    const sin = Math.sin(angle), cos = Math.cos(angle);
    return (
      <g key={n} transform={`translate(${round(200 + rx * sin)} ${round(y + ry * cos)}) rotate(${round(-sin * 9)}) scale(${round(cos)} 1)`}>
        <Stitch kind={kind} a={a} b={b} />
      </g>
    );
  });
}

export default function CapDrawing({ cap }: { cap: Cap }) {
  const id = useId();
  const [a, b] = cap.threads;
  const [top, middle, bottom] = cap.rows;
  // Arches are too tall for the thin top and bottom rows.
  const small = (m: Motif): Motif => (m === "arch" ? "dot" : m);

  return (
    <svg viewBox="30 30 390 285" role="img" aria-label={`${cap.name} cap, ${cap.note}`}>
      <defs>
        <linearGradient id={id}>
          <stop offset="0.55" stopColor={cap.cloth} />
          <stop offset="1" stopColor={cap.shade} />
        </linearGradient>
      </defs>
      <ellipse cx="226" cy="276" rx="172" ry="32" fill="#1d1646" opacity=".22" />
      <path d="M70 80L50 250A150 40 0 0 0 350 250L330 80Z" fill={`url(#${id})`} />
      <Row kind={small(top)} depth={0.15} each={8} a={a} b={b} />
      <Row kind={middle} depth={0.5} each={4} a={a} b={b} />
      <Row kind={small(bottom)} depth={0.87} each={8} a={a} b={b} />
      <Line depth={0.04} color={a} width={3} />
      <Line depth={0.255} color={b} width={4} />
      <Line depth={0.755} color={b} width={4} />
      <Line depth={0.97} color={a} width={5} />
      <ellipse cx="200" cy="80" rx="130" ry="34" fill={cap.cloth} />
      <ellipse cx="200" cy="80" rx="130" ry="34" fill={cap.shade} opacity=".28" />
      {Array.from({ length: 16 }, (_, i) => {
        const cos = Math.cos((i * Math.PI) / 8), sin = Math.sin((i * Math.PI) / 8);
        return (
          <path
            key={i} stroke={i % 2 ? a : b} strokeWidth="3"
            d={`M${round(200 + 34 * cos)} ${round(80 + 9 * sin)}L${round(200 + 106 * cos)} ${round(80 + 27 * sin)}`}
          />
        );
      })}
      <ellipse cx="200" cy="80" rx="116" ry="30" fill="none" stroke={a} strokeWidth="3" />
      <ellipse cx="200" cy="80" rx="24" ry="6.5" fill={a} />
    </svg>
  );
}
