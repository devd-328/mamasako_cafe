"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { COOKIE_IMG, HERO } from "@/lib/site";

const IMG = "https://mamasako.pk/wp-content/uploads/2025/11/";

export function Banner() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const t = setInterval(() => { if (!document.hidden) setCurrent((c) => (c + 1) % 3); }, 5500);
    return () => clearInterval(t);
  }, [paused]);

  const slide = (i: number, cls: string) => ({
    className: `slide ${cls}${i === current ? " active" : ""}`,
    "aria-roledescription": "slide",
    "aria-label": `${i + 1} of 3`,
    inert: i !== current,
  });

  return (
    <section className="banner wrap" aria-roledescription="carousel" aria-label="Highlights">
      <div
        className="slides" data-slide={current}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      >
        <div {...slide(0, "s-photo")}>
          <div className="bg" style={{ backgroundImage: `url("${HERO}")` }} />
          <div>
            <p className="eyebrow" style={{ color: "var(--mustard)" }}>Welcome to Mamasako</p>
            <h2>Born in Sicily,<br />shared with Karachi</h2>
            <p>Coffees, Moroccan teas and refreshing blends, made the way an old Sicilian lady made them for her neighbours.</p>
            <Link className="btn alt" href="/menu">Order now</Link>
          </div>
        </div>
        <div {...slide(1, "s-mustard")}>
          <div>
            <p className="eyebrow">The house rule</p>
            <h2>A free cookie with every cup</h2>
            <p>Order any coffee and a freshly baked cookie comes with it. We&apos;ve done it since the 1920s.</p>
            <Link className="btn" href="/menu#hot">See coffees</Link>
          </div>
          <div className="shot" style={{ position: "relative" }}>
            {/* eslint-disable @next/next/no-img-element */}
            <img src={IMG + "13-300x300.jpg"} alt="Mamasako Signature Frappe" />
            <img className="side" src={COOKIE_IMG} alt="A freshly baked cookie" />
          </div>
        </div>
        <div {...slide(2, "s-dark")}>
          <div>
            <p className="eyebrow" style={{ color: "var(--mustard)" }}>Only at the café</p>
            <h2>Granita di Caffè is here</h2>
            <p>Icy Sicilian coffee slush of sweetened espresso, made to order at the counter.</p>
            <Link className="btn alt" href="/menu#sicilian">Sicilian specials</Link>
          </div>
          <div className="shot"><img src={IMG + "11-300x300.jpg"} alt="Granita di Caffè" /></div>
          {/* eslint-enable @next/next/no-img-element */}
        </div>
        <div className="dots" role="group" aria-label="Choose slide">
          {[0, 1, 2].map((i) => (
            <button key={i} type="button" aria-label={`Slide ${i + 1}`} aria-current={i === current} onClick={() => setCurrent(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
