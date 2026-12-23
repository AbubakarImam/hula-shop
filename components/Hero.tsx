"use client"; // this part reacts to scrolling, so it runs in the visitor's browser

import { useEffect, useRef, useState } from "react";
import type { Cap } from "@/data/caps";
import CapPicture from "./CapPicture";
import WhatsAppButton from "./WhatsAppButton";

// How it works: the outer section is very tall, and the part you see inside it
// is "sticky" (it stays still). How far you have scrolled through the tall
// section decides which cap is showing.
export default function Hero({ caps }: { caps: Cap[] }) {
  const [current, setCurrent] = useState(0);
  const tall = useRef<HTMLElement>(null);
  const still = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const cap = caps[current];
  const last = caps.length - 1;

  // Change the page colour to match the cap.
  useEffect(() => {
    document.documentElement.style.setProperty("--ground", cap.ground);
  }, [cap]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!tall.current || !still.current) return;
      const room = tall.current.offsetHeight - still.current.offsetHeight;
      const header = parseFloat(getComputedStyle(still.current).top);
      const scrolled = header - tall.current.getBoundingClientRect().top;
      const done = room > 0 ? Math.min(1, Math.max(0, scrolled / room)) : 0;

      // 0 = first cap, 1 = second cap, 1.5 = halfway between second and third.
      // Each cap rests for a moment, then moves on smoothly.
      const exact = done * last;
      const whole = Math.floor(exact);
      const part = Math.min(1, Math.max(0, (exact - whole - 0.25) / 0.5));
      const position = whole + part * part * (3 - 2 * part);

      slides.current.forEach((slide, i) => {
        if (!slide) return;
        const away = i - position; // 0 = facing you, 0.5 = turned side-on
        // The cap turns until it is side-on, then the next one turns to face you.
        const facing = Math.abs(away) < 0.5;
        slide.style.opacity = facing ? "1" : "0";
        slide.style.transform = facing ? `scaleX(${Math.cos(away * Math.PI)})` : "none";
      });
      setCurrent(Math.round(position));
    };

    // Do the work at most once per screen refresh, so scrolling stays smooth.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [last]);

  // The small pictures are a shortcut: they scroll the page to that cap.
  const scrollToCap = (i: number) => {
    if (!tall.current || !still.current) return;
    const room = tall.current.offsetHeight - still.current.offsetHeight;
    const header = parseFloat(getComputedStyle(still.current).top);
    const start = tall.current.getBoundingClientRect().top + window.scrollY - header;
    window.scrollTo({ top: start + (last > 0 ? (room * i) / last : 0) });
  };

  return (
    <section
      ref={tall}
      className="scroller"
      aria-label="Featured caps"
      style={{ "--extra": last } as React.CSSProperties}
    >
      <div ref={still} className="hero">
        <div className="words">
          <h1>Hula caps with the stitching on show</h1>
          <p>Tall, structured caps covered in embroidery. Scroll down to see each one up close.</p>
          <div className="buttons">
            <a className="btn" href="#caps">See all caps</a>
            <a className="btn line" href="#size">Find your size</a>
          </div>
        </div>

        <div className="stage">
          <div id="bigCap">
            {caps.map((c, i) => (
              <div
                key={c.name}
                className="slide"
                ref={(el) => { slides.current[i] = el; }}
                aria-hidden={i !== current}
              >
                <CapPicture cap={c} sizes="(max-width: 640px) 100vw, 60vw" />
              </div>
            ))}
          </div>
          <p className="label" aria-live="polite">
            <b id="capName">{cap.name}</b>
            <span>{cap.note}</span>
          </p>
          <WhatsAppButton cap={cap} />
        </div>

        <div id="picker" role="group" aria-label="Go to a cap">
          {caps.map((c, i) => (
            <button
              key={c.name}
              aria-label={`Go to ${c.name}`}
              aria-current={i === current}
              onClick={() => scrollToCap(i)}
            >
              <CapPicture cap={c} sizes="84px" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
