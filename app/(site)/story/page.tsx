import type { Metadata } from "next";
import Link from "next/link";
import { StoryMotion } from "@/components/site/story-motion";
import { HERO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story",
  description: "How an old lady's coffee nook in 1920s Sicily became Mamasako, now in Karachi.",
};

const ib = { display: "inline-block" } as const;

export default function StoryPage() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="cup" viewBox="0 0 400 380">
          <ellipse cx="200" cy="335" rx="175" ry="32" fill="#2a1406" />
          <ellipse cx="200" cy="326" rx="150" ry="22" fill="#4A2410" />
          <path d="M305 195 C375 190 372 285 288 282" fill="none" style={{ stroke: "var(--cup, #FFF6E0)" }} strokeWidth="22" strokeLinecap="round" />
          <path d="M88 168 L312 168 Q306 302 230 322 L170 322 Q94 302 88 168 Z" style={{ fill: "var(--cup, #FFF6E0)" }} />
          <ellipse cx="200" cy="168" rx="112" ry="23" fill="#e9dab4" />
          <ellipse cx="200" cy="170" rx="98" ry="17" fill="#6b3a1a" />
          <text x="200" y="272" textAnchor="middle" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }} fontWeight="700" fontSize="78" fill="#381B08">M</text>
        </symbol>
        <symbol id="cookie" viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="62" fill="#c98a3e" />
          <circle cx="70" cy="70" r="62" fill="none" stroke="#a86b2a" strokeWidth="5" strokeDasharray="14 6" />
          <g fill="#3b1d0b">
            <ellipse cx="48" cy="46" rx="9" ry="7" /><ellipse cx="88" cy="40" rx="7" ry="6" />
            <ellipse cx="96" cy="78" rx="9" ry="7" /><ellipse cx="60" cy="88" rx="8" ry="7" />
            <ellipse cx="34" cy="78" rx="6" ry="5" /><ellipse cx="78" cy="106" rx="7" ry="5" />
          </g>
        </symbol>
      </svg>

      <div className="progress" aria-hidden="true" />

      <ol className="rail" aria-label="Chapters">
        <li><a href="#ch1">I · Sicily</a></li>
        <li><a href="#ch2">II · The first cups</a></li>
        <li><a href="#ch3">III · The cookie</a></li>
        <li><a href="#ch4">IV · The name</a></li>
        <li><a href="#ch5">V · The journey</a></li>
      </ol>

      <main>
        <section className="story-intro">
          <div className="bg" style={{ backgroundImage: `url('${HERO}')` }} role="img" aria-label="A yellow Mamasako cup with latte art beside cookies" />
          <div className="wrap">
            <p className="eyebrow">The story of Mamasako Coffee &amp; Cookie</p>
            <h1 style={{ overflow: "hidden" }}><span style={ib}>Once,</span> <span style={ib}>in Sicily…</span></h1>
            <p className="lede">Born in Sicily, perfected in London, shared with Karachi.</p>
            <p className="scroll-hint" aria-hidden="true">Scroll to begin ↓</p>
          </div>
        </section>

        <section className="chapter" id="ch1" data-chapter>
          <div className="wrap">
            <div className="text">
              <span className="num">Chapter I · 1920s</span>
              <h2>A stone house between the olive groves</h2>
              <p>In a quiet Sicilian village of olive groves and cobbled streets lived an old lady with a kind smile and a <span className="hl">warm heart</span>.</p>
              <p>Her little stone house, with its wooden shutters and clay-tiled roof, always smelled of freshly brewed coffee.</p>
            </div>
            <svg viewBox="0 0 500 420" role="img" aria-label="A Sicilian stone house with its shutters opening">
              <circle cx="410" cy="80" r="46" fill="#F7CB30" />
              <path d="M0 360 Q140 300 260 340 T500 320 V420 H0 Z" fill="#e9d9a8" />
              <rect x="318" y="100" width="26" height="60" fill="#8a5a32" />
              <rect x="110" y="170" width="260" height="200" fill="#d8c3a0" stroke="#381B08" strokeWidth="3" />
              <g stroke="#381B08" strokeOpacity=".18" strokeWidth="2">
                <path d="M110 300 H370 M110 235 H200 M290 235 H370 M150 300 V370 M320 300 V370" />
              </g>
              <polygon points="88,176 240,88 392,176" fill="#B5532C" stroke="#381B08" strokeWidth="3" strokeLinejoin="round" />
              <path d="M215 370 V295 A25 25 0 0 1 265 295 V370 Z" fill="#381B08" />
              {/* windows: glow behind, shutters on top */}
              <rect className="glow" x="140" y="200" width="60" height="56" fill="#F7CB30" />
              <rect className="glow" x="280" y="200" width="60" height="56" fill="#F7CB30" />
              <rect x="140" y="200" width="60" height="56" fill="none" stroke="#381B08" strokeWidth="3" />
              <rect x="280" y="200" width="60" height="56" fill="none" stroke="#381B08" strokeWidth="3" />
              <g fill="#6b4a2a" stroke="#381B08" strokeWidth="2">
                <rect className="shutter l" x="140" y="200" width="30" height="56" />
                <rect className="shutter r" x="170" y="200" width="30" height="56" />
                <rect className="shutter l" x="280" y="200" width="30" height="56" />
                <rect className="shutter r" x="310" y="200" width="30" height="56" />
              </g>
              <g className="olive">
                <path d="M-10 130 Q80 120 160 60" fill="none" stroke="#5d6b3a" strokeWidth="4" />
                <g fill="#6E7C45">
                  <ellipse cx="40" cy="120" rx="18" ry="6" transform="rotate(-30 40 120)" />
                  <ellipse cx="70" cy="128" rx="18" ry="6" transform="rotate(25 70 128)" />
                  <ellipse cx="95" cy="102" rx="18" ry="6" transform="rotate(-40 95 102)" />
                  <ellipse cx="122" cy="98" rx="18" ry="6" transform="rotate(20 122 98)" />
                  <ellipse cx="140" cy="72" rx="16" ry="5" transform="rotate(-50 140 72)" />
                </g>
                <circle cx="82" cy="114" r="6" fill="#381B08" />
              </g>
            </svg>
          </div>
        </section>

        <section className="chapter dark flip" id="ch2" data-chapter>
          <div className="wrap">
            <div className="text">
              <span className="num">Chapter II</span>
              <h2>Coffee for whoever stopped by</h2>
              <p className="beat">She began serving coffee to neighbours who knocked, pouring steaming cups with gentle hands.</p>
              <p className="beat">Word spread past the village. Travellers walked up the winding road just to taste it.</p>
              <p className="beat">Coffee brewed with <span className="hl">patience, love</span> and a touch of Sicilian charm.</p>
            </div>
            <svg viewBox="0 0 300 380" role="img" aria-label="Coffee pouring into a cup">
              <clipPath id="cup-in"><path d="M50 120 L250 120 Q245 290 180 310 L120 310 Q55 290 50 120 Z" /></clipPath>
              <rect className="pour" x="143" y="0" width="14" height="140" rx="7" fill="#6b3a1a" opacity="0" />
              <ellipse cx="150" cy="338" rx="135" ry="22" fill="#2a1406" />
              <path d="M248 150 C305 148 300 235 236 232" fill="none" stroke="#F7CB30" strokeWidth="18" strokeLinecap="round" />
              <path d="M50 120 L250 120 Q245 290 180 310 L120 310 Q55 290 50 120 Z" fill="#F7CB30" />
              <g clipPath="url(#cup-in)">
                <rect x="0" y="120" width="300" height="240" fill="#e9b81f" />
                <rect className="coffee" x="0" y="120" width="300" height="240" fill="#6b3a1a" transform="translate(0 20)" />
              </g>
              <path className="art-heart" d="M150 172 C128 158 132 146 142 148 C147 149 150 154 150 156 C150 154 153 149 158 148 C168 146 172 158 150 172 Z" fill="#f3e2c0" />
              <ellipse cx="150" cy="120" rx="100" ry="10" fill="none" stroke="#381B08" strokeOpacity=".3" strokeWidth="3" />
            </svg>
          </div>
        </section>

        <section className="chapter mustard" id="ch3" data-chapter>
          <div className="wrap">
            <div className="text">
              <span className="num">Chapter III</span>
              <h2>Then came the cookies</h2>
              <p>One afternoon, with roasted beans scenting the house, she set a tray of <span className="hl" style={{ backgroundImage: "linear-gradient(transparent 58%, #FFF6E0 58% 92%, transparent 92%)" }}>golden, buttery cookies</span> beside the cups.</p>
              <p>The sweetness was right next to the rich coffee, and her home became a place of gathering, laughter and warmth.</p>
            </div>
            <svg viewBox="0 0 520 320" role="img" aria-label="A tray of cookies sliding next to a coffee cup">
              <use href="#cup" x="300" y="40" width="230" height="220" />
              <g className="tray">
                <ellipse cx="170" cy="250" rx="170" ry="34" fill="#4A2410" />
                <ellipse cx="170" cy="242" rx="158" ry="26" fill="#8a5a32" />
                <use href="#cookie" x="30" y="170" width="90" height="90" />
                <use href="#cookie" x="120" y="160" width="100" height="100" />
                <use href="#cookie" x="215" y="172" width="88" height="88" />
                <use href="#cookie" x="85" y="120" width="80" height="80" />
                <use href="#cookie" x="170" y="118" width="80" height="80" />
              </g>
            </svg>
          </div>
        </section>

        <section className="chapter dark name" id="ch4" data-chapter>
          <div className="wrap">
            <span className="num">Chapter IV · What her customers called her</span>
            <div className="name-word" aria-label="Mamasako">
              {"Mamasako".split("").map((ch, i) => <span key={i} aria-hidden="true">{ch}</span>)}
            </div>
            <p className="meaning">“the old motherly lady with <span className="hl">worn clothes</span>”</p>
            <p className="small">She was always busy serving and always smiling, and never worried about her clothes. What mattered was the joy she poured into every cup and every cookie.</p>
          </div>
        </section>

        <section className="chapter flip" id="ch5" data-chapter>
          <div className="wrap">
            <div className="text">
              <span className="num">Chapter V</span>
              <h2>From a village nook to Karachi</h2>
              <p>The little coffee nook became a legend of hospitality, comfort and timeless taste.</p>
              <p>Born in Sicily, perfected in London, and now <span className="hl">shared with Karachi</span>: still warm, welcoming and full of flavour.</p>
            </div>
            <svg viewBox="0 0 800 400" role="img" aria-label="A route from Sicily to London to Karachi">
              <defs>
                <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#381B08" opacity=".15" /></pattern>
              </defs>
              <rect width="800" height="400" rx="28" fill="url(#dots)" />
              <path className="route" d="M330 280 C220 250 140 190 170 110 C300 50 540 90 650 220" fill="none" stroke="#381B08" strokeWidth="5" strokeLinecap="round" />
              <g className="map-labels">
                <g className="stop"><circle cx="330" cy="280" r="12" fill="#F7CB30" stroke="#381B08" strokeWidth="4" /><text x="350" y="310">Sicily</text><text className="sub" x="350" y="330">1920s · where it began</text></g>
                <g className="stop"><circle cx="170" cy="110" r="12" fill="#F7CB30" stroke="#381B08" strokeWidth="4" /><text x="60" y="80">London</text><text className="sub" x="60" y="60">perfected</text></g>
                <g className="stop"><circle cx="650" cy="220" r="12" fill="#F7CB30" stroke="#381B08" strokeWidth="4" /><text x="610" y="270">Karachi</text><text className="sub" x="610" y="290">shared, today</text></g>
              </g>
            </svg>
          </div>
        </section>

        <section className="finale">
          <div className="wrap" data-reveal>
            <blockquote>“Stories are nice, but coffee is important.”</blockquote>
            <Link className="btn" href="/menu">So, what are you having? →</Link>
          </div>
        </section>
      </main>
      <StoryMotion />
    </>
  );
}
