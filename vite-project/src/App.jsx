import React, { useEffect, useState } from "react";
import {
  MapPin,
  Clock,
  Users,
  ArrowRight,
  Plus,
  Compass,
  Menu,
  X,
  Camera,
} from "lucide-react";

/**
 * MemoryMap — Landing / Home Page
 * A premium personal travel-journal aesthetic: cream paper, forest-green
 * ink, soft lavender wash, gold foil accents. The signature motif is a
 * "field journal" map — a stitched-paper circle with pinned photographs,
 * washi-tape corners, and a dotted flight path connecting them, echoing
 * the way a traveler pins postcards to a corkboard.
 */

const FONT_IMPORT_ID = "memorymap-fonts";

function useFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_IMPORT_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_IMPORT_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap";
    document.head.appendChild(link);
  }, []);
}

const STATS = [
  { label: "Memories", value: "24" },
  { label: "Places", value: "12" },
  { label: "Cities", value: "8" },
];

const FEATURES = [
  {
    icon: Compass,
    title: "Memory Map",
    copy:
      "Every place you've been, pinned exactly where it happened. Zoom from a single street to your whole life abroad.",
  },
  {
    icon: Clock,
    title: "Personal Timeline",
    copy:
      "Scroll back through the years the way you actually remember them — season by season, trip by trip.",
  },
  {
    icon: Users,
    title: "People & Moments",
    copy:
      "See who was there. Every memory is tied to the people who made it worth keeping.",
  },
];

const FLOAT_CARDS = [
  {
    title: "A Weekend to Remember",
    place: "Bangalore",
    rotate: -7,
    top: "6%",
    left: "-9%",
    tape: "left",
  },
  {
    title: "Hackathon Night",
    place: "Hyderabad",
    rotate: 5,
    top: "58%",
    left: "-14%",
    tape: "right",
  },
  {
    title: "First Trip of the Year",
    place: "Chennai",
    rotate: 4,
    top: "72%",
    left: "58%",
    tape: "left",
  },
];

function Postmark({ value, label }) {
  return (
    <div className="mm-postmark">
      <svg viewBox="0 0 84 84" className="mm-postmark__ring" aria-hidden="true">
        <circle cx="42" cy="42" r="39" fill="none" strokeWidth="1.2" strokeDasharray="2 3" />
      </svg>
      <span className="mm-postmark__value">{value}</span>
      <span className="mm-postmark__label">{label}</span>
    </div>
  );
}

function MapVisual() {
  return (
    <div className="mm-mapvisual">
      <svg viewBox="0 0 520 520" className="mm-mapvisual__base" aria-hidden="true">
        <circle cx="260" cy="260" r="230" fill="var(--cream-deep)" stroke="var(--gold)" strokeWidth="1.5" />
        <circle cx="260" cy="260" r="230" fill="none" stroke="var(--navy)" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="1 6" />
        {/* stylised contour lines, like a topographic travel journal sketch */}
        <path d="M90 190 C 180 140, 340 150, 430 210" fill="none" stroke="var(--forest)" strokeOpacity="0.18" strokeWidth="1.4" />
        <path d="M70 260 C 170 210, 350 220, 450 270" fill="none" stroke="var(--forest)" strokeOpacity="0.22" strokeWidth="1.4" />
        <path d="M85 330 C 190 300, 330 300, 440 340" fill="none" stroke="var(--forest)" strokeOpacity="0.18" strokeWidth="1.4" />
        <path d="M120 395 C 200 375, 320 375, 400 400" fill="none" stroke="var(--forest)" strokeOpacity="0.14" strokeWidth="1.4" />

        {/* dotted flight path connecting three pins */}
        <path
          d="M150 190 Q 230 120 300 190 T 360 340"
          fill="none"
          stroke="var(--lavender)"
          strokeWidth="2.2"
          strokeDasharray="1 9"
          strokeLinecap="round"
        />

        {/* pins */}
        {[
          { x: 150, y: 190 },
          { x: 300, y: 190 },
          { x: 360, y: 340 },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <circle r="14" fill="var(--forest)" opacity="0.14">
              <animate attributeName="r" values="14;20;14" dur="2.8s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
              <animate attributeName="opacity" values="0.16;0;0.16" dur="2.8s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
            </circle>
            <circle r="6.5" fill="var(--forest)" stroke="var(--cream)" strokeWidth="2" />
          </g>
        ))}
      </svg>

      {FLOAT_CARDS.map((c, i) => (
        <div
          key={i}
          className="mm-floatcard"
          style={{ top: c.top, left: c.left, transform: `rotate(${c.rotate}deg)` }}
        >
          <span className={`mm-floatcard__tape mm-floatcard__tape--${c.tape}`} />
          <div className="mm-floatcard__photo">
            <Camera size={18} strokeWidth={1.6} />
          </div>
          <p className="mm-floatcard__title">{c.title}</p>
          <p className="mm-floatcard__place">
            <MapPin size={11} strokeWidth={2} /> {c.place}
          </p>
        </div>
      ))}

      <div className="mm-stats-row">
        {STATS.map((s) => (
          <Postmark key={s.label} value={s.value} label={s.label} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  useFonts();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="mm-root">
      <style>{`
        .mm-root {
          --cream: #FBF7EE;
          --cream-deep: #F2EAD6;
          --navy: #1C2A38;
          --forest: #2F5D50;
          --forest-deep: #21453C;
          --lavender: #B4A7D6;
          --lavender-deep: #8C7DBB;
          --gold: #C6A155;

          --font-display: 'Fraunces', ui-serif, Georgia, serif;
          --font-body: 'Inter', ui-sans-serif, system-ui, sans-serif;
          --font-mono: 'IBM Plex Mono', ui-monospace, monospace;

          background: var(--cream);
          color: var(--navy);
          font-family: var(--font-body);
          overflow-x: hidden;
          position: relative;
        }

        .mm-root * { box-sizing: border-box; }

        .mm-paper-texture {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image: radial-gradient(var(--navy) 0.5px, transparent 0.5px);
          background-size: 22px 22px;
          opacity: 0.035;
        }

        /* ---------- NAV ---------- */
        .mm-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 26px 56px;
          position: relative;
          z-index: 20;
        }
        .mm-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 22px;
          letter-spacing: -0.01em;
        }
        .mm-logo__mark {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: var(--forest);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--cream);
        }
        .mm-nav__links {
          display: flex;
          align-items: center;
          gap: 40px;
          font-size: 14.5px;
          font-weight: 500;
          color: var(--navy);
        }
        .mm-nav__links a {
          color: inherit;
          text-decoration: none;
          opacity: 0.72;
          transition: opacity 0.2s ease;
          position: relative;
        }
        .mm-nav__links a:hover { opacity: 1; }
        .mm-nav__links a::after {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: -6px;
          height: 1px;
          background: var(--gold);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }
        .mm-nav__links a:hover::after { transform: scaleX(1); }

        .mm-nav__cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--navy);
          color: var(--cream);
          border: none;
          padding: 11px 22px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 500;
          font-family: var(--font-body);
          cursor: pointer;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .mm-nav__cta:hover { background: var(--forest); transform: translateY(-1px); }

        .mm-nav__burger {
          display: none;
          background: none;
          border: none;
          color: var(--navy);
          cursor: pointer;
        }

        .mm-mobile-menu {
          display: none;
          flex-direction: column;
          gap: 4px;
          padding: 0 24px 20px;
          position: relative;
          z-index: 20;
        }
        .mm-mobile-menu a {
          padding: 12px 4px;
          color: var(--navy);
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          border-bottom: 1px solid rgba(28,42,56,0.08);
        }

        /* ---------- HERO ---------- */
        .mm-hero {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 24px;
          align-items: center;
          padding: 40px 56px 90px;
          position: relative;
          z-index: 10;
        }
        .mm-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--forest-deep);
          background: rgba(47,93,80,0.08);
          padding: 7px 14px;
          border-radius: 999px;
          margin-bottom: 26px;
        }
        .mm-eyebrow__dot {
          width: 6px; height: 6px; border-radius: 50%; background: var(--gold);
        }

        .mm-hero h1 {
          font-family: var(--font-display);
          font-weight: 500;
          font-size: 64px;
          line-height: 1.04;
          letter-spacing: -0.015em;
          margin: 0 0 26px;
          color: var(--navy);
        }
        .mm-hero h1 em {
          font-style: italic;
          color: var(--forest);
        }

        .mm-hero p.mm-sub {
          font-size: 18px;
          line-height: 1.6;
          color: rgba(28,42,56,0.68);
          max-width: 460px;
          margin: 0 0 40px;
        }

        .mm-hero__actions {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 56px;
        }
        .mm-btn-primary, .mm-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 15px 26px;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 500;
          font-family: var(--font-body);
          cursor: pointer;
          border: 1px solid transparent;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .mm-btn-primary {
          background: var(--forest);
          color: var(--cream);
          box-shadow: 0 10px 26px -12px rgba(47,93,80,0.55);
        }
        .mm-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px rgba(47,93,80,0.65); }
        .mm-btn-secondary {
          background: transparent;
          color: var(--navy);
          border-color: rgba(28,42,56,0.18);
        }
        .mm-btn-secondary:hover { border-color: var(--navy); transform: translateY(-2px); }

        .mm-hero__foot {
          font-family: var(--font-mono);
          font-size: 12.5px;
          color: rgba(28,42,56,0.5);
          letter-spacing: 0.02em;
        }

        /* ---------- MAP VISUAL ---------- */
        .mm-mapvisual {
          position: relative;
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
          padding: 46px 20px;
        }
        .mm-mapvisual__base {
          width: 100%;
          height: auto;
          display: block;
          filter: drop-shadow(0 30px 40px rgba(28,42,56,0.14));
        }

        .mm-floatcard {
          position: absolute;
          width: 168px;
          background: var(--cream);
          border-radius: 14px;
          padding: 12px 14px 14px;
          box-shadow: 0 18px 34px -14px rgba(28,42,56,0.32);
          transition: transform 0.35s ease;
        }
        .mm-floatcard:hover { transform: rotate(0deg) translateY(-4px) scale(1.03) !important; }
        .mm-floatcard__tape {
          position: absolute;
          top: -10px;
          width: 40px;
          height: 18px;
          background: rgba(180,167,214,0.55);
          border: 1px solid rgba(180,167,214,0.7);
        }
        .mm-floatcard__tape--left { left: 14px; transform: rotate(-6deg); }
        .mm-floatcard__tape--right { right: 14px; transform: rotate(6deg); }
        .mm-floatcard__photo {
          width: 100%;
          height: 74px;
          border-radius: 9px;
          background: linear-gradient(135deg, var(--lavender) 0%, var(--forest) 130%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.85);
          margin-bottom: 10px;
        }
        .mm-floatcard__title {
          font-family: var(--font-display);
          font-size: 14px;
          font-weight: 500;
          margin: 0 0 4px;
          line-height: 1.25;
          color: var(--navy);
        }
        .mm-floatcard__place {
          display: flex;
          align-items: center;
          gap: 4px;
          font-family: var(--font-mono);
          font-size: 10.5px;
          color: var(--forest-deep);
          margin: 0;
        }

        .mm-stats-row {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 8px;
        }
        .mm-postmark {
          position: relative;
          width: 84px;
          height: 84px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .mm-postmark__ring circle { stroke: var(--gold); }
        .mm-postmark__ring {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }
        .mm-postmark__value {
          font-family: var(--font-display);
          font-size: 21px;
          font-weight: 600;
          color: var(--navy);
          z-index: 1;
        }
        .mm-postmark__label {
          font-family: var(--font-mono);
          font-size: 9.5px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--forest-deep);
          z-index: 1;
        }

        /* ---------- STORY SECTION ---------- */
        .mm-story {
          padding: 30px 56px 20px;
          text-align: center;
          position: relative;
          z-index: 10;
        }
        .mm-story__kicker {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--lavender-deep);
          margin: 0 0 14px;
        }
        .mm-story h2 {
          font-family: var(--font-display);
          font-style: italic;
          font-weight: 500;
          font-size: 34px;
          max-width: 640px;
          margin: 0 auto;
          line-height: 1.4;
          color: var(--navy);
        }

        /* ---------- FEATURES ---------- */
        .mm-features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          padding: 64px 56px 100px;
          position: relative;
          z-index: 10;
        }
        .mm-feature {
          background: var(--cream-deep);
          border: 1px solid rgba(28,42,56,0.06);
          border-radius: 22px;
          padding: 34px 30px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .mm-feature:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 40px -22px rgba(28,42,56,0.22);
          border-color: rgba(198,161,85,0.4);
        }
        .mm-feature__icon {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          background: var(--forest);
          color: var(--cream);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
        }
        .mm-feature h3 {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 20px;
          margin: 0 0 10px;
          color: var(--navy);
        }
        .mm-feature p {
          font-size: 14.5px;
          line-height: 1.65;
          color: rgba(28,42,56,0.62);
          margin: 0;
        }

        /* ---------- FOOTER ---------- */
        .mm-footer {
          background: var(--navy);
          color: rgba(251,247,238,0.72);
          padding: 64px 56px 32px;
          position: relative;
          z-index: 10;
        }
        .mm-footer__top {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr;
          gap: 32px;
          padding-bottom: 44px;
          border-bottom: 1px solid rgba(251,247,238,0.12);
        }
        .mm-footer__brand {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 600;
          color: var(--cream);
          margin: 0 0 12px;
        }
        .mm-footer__tag {
          font-size: 13.5px;
          line-height: 1.6;
          max-width: 260px;
          color: rgba(251,247,238,0.55);
        }
        .mm-footer h4 {
          font-family: var(--font-mono);
          font-size: 11.5px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--gold);
          margin: 0 0 16px;
        }
        .mm-footer ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
        .mm-footer a {
          color: rgba(251,247,238,0.68);
          text-decoration: none;
          font-size: 13.5px;
          transition: color 0.2s ease;
        }
        .mm-footer a:hover { color: var(--cream); }
        .mm-footer__bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 26px;
          font-size: 12px;
          font-family: var(--font-mono);
          color: rgba(251,247,238,0.4);
        }

        @media (max-width: 980px) {
          .mm-nav__links { display: none; }
          .mm-nav__burger { display: block; }
          .mm-mobile-menu.open { display: flex; }
          .mm-hero { grid-template-columns: 1fr; padding: 20px 24px 60px; text-align: left; }
          .mm-hero h1 { font-size: 44px; }
          .mm-floatcard { display: none; }
          .mm-mapvisual { max-width: 380px; }
          .mm-features { grid-template-columns: 1fr; padding: 40px 24px 70px; }
          .mm-story { padding: 20px 24px; }
          .mm-story h2 { font-size: 26px; }
          .mm-footer { padding: 48px 24px 24px; }
          .mm-footer__top { grid-template-columns: 1fr 1fr; }
          .mm-footer__bottom { flex-direction: column; gap: 10px; align-items: flex-start; }
          .mm-nav { padding: 20px 24px; }
        }
        @media (max-width: 560px) {
          .mm-footer__top { grid-template-columns: 1fr; }
          .mm-hero h1 { font-size: 36px; }
          .mm-hero__actions { flex-direction: column; align-items: stretch; }
        }
      `}</style>

      <div className="mm-paper-texture" />

      <nav className="mm-nav">
        <div className="mm-logo">
          <span className="mm-logo__mark"><MapPin size={17} strokeWidth={2} /></span>
          MemoryMap
        </div>
        <div className="mm-nav__links">
          <a href="#explore">Explore</a>
          <a href="#timeline">Timeline</a>
          <a href="#memories">Memories</a>
          <a href="#people">People</a>
        </div>
        <button className="mm-nav__cta">
          <Plus size={16} strokeWidth={2.2} /> Add a memory
        </button>
        <button className="mm-nav__burger" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div className={`mm-mobile-menu ${menuOpen ? "open" : ""}`}>
        <a href="#explore">Explore</a>
        <a href="#timeline">Timeline</a>
        <a href="#memories">Memories</a>
        <a href="#people">People</a>
      </div>

      <header className="mm-hero">
        <div>
          <span className="mm-eyebrow"><span className="mm-eyebrow__dot" />Your living atlas</span>
          <h1>
            Every place<br />has a <em>story.</em>
          </h1>
          <p className="mm-sub">
            Turn the places you've visited into a beautiful timeline of memories —
            pin the moment, keep the people, and revisit it all on a map that
            grows with your life.
          </p>
          <div className="mm-hero__actions">
            <button className="mm-btn-primary">
              Explore my memories <ArrowRight size={16} strokeWidth={2.2} />
            </button>
            <button className="mm-btn-secondary">
              <Plus size={16} strokeWidth={2.2} /> Add a memory
            </button>
          </div>
          <p className="mm-hero__foot">24 memories · 12 places · 8 cities — and counting</p>
        </div>

        <MapVisual />
      </header>

      <section className="mm-story">
        <p className="mm-story__kicker">Why MemoryMap</p>
        <h2>Your memories. Your places. Your story.</h2>
      </section>

      <section className="mm-features">
        {FEATURES.map((f) => (
          <div className="mm-feature" key={f.title}>
            <div className="mm-feature__icon">
              <f.icon size={22} strokeWidth={1.8} />
            </div>
            <h3>{f.title}</h3>
            <p>{f.copy}</p>
          </div>
        ))}
      </section>

      <footer className="mm-footer">
        <div className="mm-footer__top">
          <div>
            <p className="mm-footer__brand">MemoryMap</p>
            <p className="mm-footer__tag">
              A personal timeline of places — for the moments worth finding again.
            </p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li><a href="#explore">Explore</a></li>
              <li><a href="#timeline">Timeline</a></li>
              <li><a href="#memories">Memories</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#story">Our story</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Follow</h4>
            <ul>
              <li><a href="#instagram">Instagram</a></li>
              <li><a href="#pinterest">Pinterest</a></li>
              <li><a href="#twitter">X / Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="mm-footer__bottom">
          <span>© 2026 MemoryMap. Every place has a story.</span>
          <span>Made for wanderers.</span>
        </div>
      </footer>
    </div>
  );
}