"use client";

import { useState } from "react";

export default function SizeHelper() {
  const [cm, setCm] = useState(58);

  return (
    <div className="tape">
      <label htmlFor="cm">Around your head</label>
      <output htmlFor="cm">{cm} cm</output>
      <input
        id="cm" type="range" min={50} max={66} step={0.5}
        value={cm} onChange={(e) => setCm(Number(e.target.value))}
      />
      {/* 1 inch = 2.54 cm */}
      <p id="inOut">{`That is ${(cm / 2.54).toFixed(1)} inches.`}</p>
    </div>
  );
}
