"use client"; // this part reacts to clicks, so it runs in the visitor's browser

import { useEffect, useRef, useState } from "react";
import type { Cap } from "@/data/caps";
import CapPicture from "./CapPicture";
import WhatsAppButton from "./WhatsAppButton";

export default function Hero({ caps }: { caps: Cap[] }) {
  // "current" remembers which cap is showing. Changing it redraws the hero.
  const [current, setCurrent] = useState(0);
  const touchStart = useRef(0);
  const cap = caps[current];

  // Move forward (1) or back (-1), wrapping round at either end.
  const move = (step: number) =>
    setCurrent((now) => (now + step + caps.length) % caps.length);

  // Change the page colour to match the cap.
  useEffect(() => {
    document.documentElement.style.setProperty("--ground", cap.ground);
  }, [cap]);

  return (
    <section
      className="hero"
      aria-label="Featured caps"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      <div className="words">
        <h1>Hula caps with the stitching on show</h1>
        <p>Tall, structured caps covered in embroidery. Pick a colour and see it up close.</p>
        <div className="buttons">
          <a className="btn" href="#caps">See all caps</a>
          <a className="btn line" href="#size">Find your size</a>
        </div>
      </div>

      <div className="stage">
        <div
          id="bigCap"
          onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const distance = e.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
          }}
        >
          {/* A new "key" makes the slide-in animation play again */}
          <CapPicture key={current} cap={cap} sizes="(max-width: 640px) 100vw, 60vw" />
        </div>
        <div className="bar">
          <button id="prev" aria-label="Previous cap" onClick={() => move(-1)}>←</button>
          <p aria-live="polite">
            <b id="capName">{cap.name}</b>
            <span>{cap.note}</span>
          </p>
          <button id="next" aria-label="Next cap" onClick={() => move(1)}>→</button>
        </div>
        <WhatsAppButton cap={cap} />
      </div>

      <div id="picker" role="group" aria-label="Choose a cap">
        {caps.map((c, i) => (
          <button
            key={c.name}
            aria-label={`Show ${c.name}`}
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
          >
            <CapPicture cap={c} sizes="84px" />
          </button>
        ))}
      </div>
    </section>
  );
}
