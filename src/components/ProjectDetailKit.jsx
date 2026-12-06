// src/components/ProjectDetailKit.jsx
// Shared pieces for the project detail pages (E-Commerce, Solvera, TaskFlow).
// Same tokens as the home page: --ink, --muted, --brass, --bg, --line,
// plus the frame / sheet / annotation classes.
import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── ICONS ─────────────────────────────────────────────────────────────────────
const iconProps = {
  width: 14,
  height: 14,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const IconGithub = () => (
  <svg {...iconProps}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
  </svg>
);
export const IconArrowLeft = () => (
  <svg {...iconProps}>
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);
export const IconExternal = () => (
  <svg {...iconProps}>
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);
export const IconChevronLeft = () => (
  <svg {...iconProps} width="16" height="16">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
export const IconChevronRight = () => (
  <svg {...iconProps} width="16" height="16">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
// For feature icons: <svg {...featureIconProps}>…</svg>
export const featureIconProps = {
  width: 14,
  height: 14,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
};

// ── ANIMATION ─────────────────────────────────────────────────────────────────
// One load sequence (same rhythm as the home page hero) + scroll reveals.
// Attach the returned ref to the page's root element.
export const useDetailAnimations = () => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".detail-item", {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.utils.toArray(".reveal-section").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          y: 50,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
        });
      });

      gsap.from(".stat-card", {
        scrollTrigger: { trigger: ".stats-row", start: "top 88%", once: true },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
};

// ── SHARED STYLES ─────────────────────────────────────────────────────────────
export const btnPrimary = { background: "var(--brass)", color: "var(--bg)" };
export const btnOutline = { border: "1px solid var(--line)", color: "var(--ink)" };

// ── SMALL COMPONENTS ──────────────────────────────────────────────────────────
export const Tag = ({ label }) => (
  <span
    className="font-mono text-[11px] px-2.5 py-1 rounded-md"
    style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
  >
    {label}
  </span>
);

export const SectionLabel = ({ children }) => (
  <p className="font-mono text-xs tracking-widest mb-6" style={{ color: "var(--muted)" }}>
    — {children}
  </p>
);

export const Panel = ({ children, className = "" }) => (
  <div className={`sheet rounded-2xl p-6 md:p-8 ${className}`}>{children}</div>
);

export const Section = ({ children, reveal = true }) => (
  <section className="px-6 md:px-16 pb-16">
    <div className={`max-w-6xl mx-auto ${reveal ? "reveal-section" : ""}`}>{children}</div>
  </section>
);

export const StatsRow = ({ stats }) => (
  <section className="px-6 md:px-16 pb-14">
    <div className="max-w-6xl mx-auto">
      <div className="stats-row grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="stat-card sheet rounded-2xl p-4 md:p-5 flex flex-col gap-1">
            <span
              className="text-2xl md:text-3xl tracking-tight"
              style={{ color: "var(--ink)" }}
            >
              {s.value}
            </span>
            <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const RoleCards = ({ roles }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
    {roles.map((r) => (
      <div
        key={r.who}
        className="sheet rounded-2xl p-5 md:p-6 transition-colors duration-300 hover:border-[var(--brass)]"
        style={{ border: "1px solid var(--line)" }}
      >
        <p className="font-mono text-xs mb-3" style={{ color: "var(--brass)" }}>
          {r.who}
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          {r.text}
        </p>
      </div>
    ))}
  </div>
);

export const FeatureList = ({ items }) => (
  <div>
    {items.map((f) => (
      <div
        key={f.title}
        className="flex gap-4 items-start py-4 last:border-0"
        style={{ borderBottom: "1px solid var(--line)" }}
      >
        <div
          className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center"
          style={{ border: "1px solid var(--line)", color: "var(--brass)" }}
        >
          {f.icon || (
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--brass)" }} />
          )}
        </div>
        <div>
          <p className="text-sm md:text-base font-medium mb-0.5" style={{ color: "var(--ink)" }}>
            {f.title}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            {f.desc}
          </p>
        </div>
      </div>
    ))}
  </div>
);

export const StackTable = ({ rows }) => (
  <div>
    <div className="grid grid-cols-3 gap-4 pb-2 font-mono text-xs" style={{ color: "var(--muted)", opacity: 0.7 }}>
      <span>Layer</span>
      <span>Tech</span>
      <span>Purpose</span>
    </div>
    {rows.map(([layer, tech, purpose]) => (
      <div
        key={layer}
        className="grid grid-cols-3 gap-4 py-3 items-baseline"
        style={{ borderTop: "1px solid var(--line)" }}
      >
        <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>{layer}</span>
        <span className="text-sm font-medium" style={{ color: "var(--ink)" }}>{tech}</span>
        <span className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{purpose}</span>
      </div>
    ))}
  </div>
);

// ── HERO ──────────────────────────────────────────────────────────────────────
// buttons: [{ label, href }] — the first one is the brass primary button.
export const DetailHero = ({ status, titleLead, titleAccent, description, tags, buttons, note }) => (
  <section className="px-6 md:px-16 pt-24 pb-12 md:pb-16">
    <div className="max-w-6xl mx-auto flex flex-col gap-6">
      <Link
        to="/projects"
        className="detail-item no-underline inline-flex items-center gap-2 font-mono text-xs w-fit transition-colors duration-200 hover:text-[var(--ink)]"
        style={{ color: "var(--muted)" }}
      >
        <IconArrowLeft /> Back to projects
      </Link>

      <p className="detail-item annotation w-fit">[ {status} ]</p>

      <h1
        className="detail-item text-3xl md:text-5xl leading-tight md:leading-[1.15] tracking-tight"
        style={{ color: "var(--ink)" }}
      >
        {titleLead} <br />
        <span style={{ color: "var(--brass)" }}>{titleAccent}</span>
      </h1>

      <p
        className="detail-item w-full md:w-[70%] text-sm md:text-base leading-relaxed"
        style={{ color: "var(--muted)" }}
      >
        {description}
      </p>

      <div className="detail-item flex flex-wrap gap-2">
        {tags.map((t) => (
          <Tag key={t} label={t} />
        ))}
      </div>

      <div className="detail-item flex flex-wrap items-center gap-3 mt-2">
        {buttons.map((b, i) => (
          <a
            key={b.label}
            href={b.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-opacity duration-200 hover:opacity-90"
            style={i === 0 ? btnPrimary : btnOutline}
          >
            <IconGithub /> {b.label}
          </a>
        ))}
        {note && (
          <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
            {note}
          </span>
        )}
      </div>
    </div>
  </section>
);

// ── FOOTER ────────────────────────────────────────────────────────────────────
export const DetailFooter = ({ buttons }) => (
  <section className="px-6 md:px-16 pb-28">
    <div className="max-w-6xl mx-auto reveal-section">
      <div
        className="pt-10 flex flex-col items-center gap-5 text-center"
        style={{ borderTop: "1px solid var(--line)" }}
      >
        <p className="font-mono text-xs tracking-widest" style={{ color: "var(--muted)" }}>
          — Explore the code
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {buttons.map((b, i) => (
            <a
              key={b.label}
              href={b.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-opacity duration-200 hover:opacity-90"
              style={i === 0 ? btnPrimary : btnOutline}
            >
              <IconGithub /> {b.label} <IconExternal />
            </a>
          ))}
        </div>
        <Link
          to="/projects"
          className="no-underline inline-flex items-center gap-2 font-mono text-xs transition-colors duration-200 hover:text-[var(--ink)]"
          style={{ color: "var(--muted)" }}
        >
          <IconArrowLeft /> Back to all projects
        </Link>
      </div>
    </div>
  </section>
);