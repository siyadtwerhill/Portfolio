import React, { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { Link } from "react-router-dom";
// Use your specific asset path
import imgStorefront from "../assets/ecom-storefront.png";
import taskFlow from "../assets/taskflow.png";
import imgSolvera from "../assets/solvera-dashboard.png";

// ── PROJECT DATA ──────────────────────────────────────────────────────────────
const projects = [
  {
    id: 1,
    title: "Solvera Retail",
    type: "Multi-Tenant SaaS",
    status: "In Development", // optional: remove this line to hide the badge
    description:
      "Multi-tenant retail management SaaS for shop owners, branch managers, and cashiers. Covers POS, inventory, cash registers, returns, expenses, and plan-based feature gating, with branch-scoped permissions enforced server-side.",
    highlights: [
      "Multi-tenant, branch-scoped data isolation",
      "POS with cash register audit log",
      "Role permissions + plan-based feature gating",
    ],
    tags: ["React", "Laravel", "Tailwind", "PHP", "MySQL"],
    image: imgSolvera,
    featured: true,
    githubUrl: "https://github.com/siyadtwerhill/Solovra_web_frontend",
    githubLabel: "Frontend",
    liveUrl: "/solvera",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    type: "Marketplace",
    description:
      "Three-portal full-stack marketplace system featuring ShopHub storefront, vendor dashboard, and AdminOS panel. Built with React 19, Laravel 10 REST API, Sanctum authentication, and MySQL.",
    highlights: [
      "Storefront, vendor and admin portals",
      "Sanctum token authentication",
      "Decoupled React SPA + Laravel REST API",
    ],
    tags: ["React", "Laravel", "Tailwind", "PHP", "MySQL"],
    image: imgStorefront,
    githubUrl: "https://github.com/siyadtwerhill/E_commarce_site_front",
    githubLabel: "Frontend",
    backendUrl: "https://github.com/siyadtwerhill/E_commarce_backend_by_yae",
    liveUrl: "/e-commerce",
  },
  {
    id: 3,
    title: "TaskFlow",
    type: "Real-Time App",
    description:
      "Real-time classroom task management platform for teachers, students, and independent learners. Built with FastAPI, async SQLAlchemy, PostgreSQL, WebSockets, and a React + Vite frontend.",
    highlights: [
      "Live updates over WebSockets",
      "JWT auth with silent token refresh",
      "Streaks, leaderboards and 3 user roles",
    ],
    tags: ["React", "FastAPI", "Python", "PostgreSQL", "Tailwind"],
    image: taskFlow,
    githubUrl: "https://github.com/siyadtwerhill/Learning_Hub",
    githubLabel: "Source Code",
    liveUrl: "/taskflow",
  },
];

// ── TAG STYLES ────────────────────────────────────────────────────────────────
const tagStyles = {
  Laravel:    "text-orange-400 bg-orange-400/10 border-orange-400/25",
  React:      "text-sky-400 bg-sky-400/10 border-sky-400/25",
  Tailwind:   "text-indigo-400 bg-indigo-400/10 border-indigo-400/25",
  PHP:        "text-violet-400 bg-violet-400/10 border-violet-400/25",
  MySQL:      "text-blue-400 bg-blue-400/10 border-blue-400/25",
  FastAPI:    "text-emerald-400 bg-emerald-400/10 border-emerald-400/25",
  Python:     "text-yellow-400 bg-yellow-400/10 border-yellow-400/25",
  PostgreSQL: "text-cyan-400 bg-cyan-400/10 border-cyan-400/25",
};
const tagDotStyles = {
  Laravel: "bg-orange-400", React: "bg-sky-400", Tailwind: "bg-indigo-400", PHP: "bg-violet-400",
  MySQL: "bg-blue-400", FastAPI: "bg-emerald-400", Python: "bg-yellow-400", PostgreSQL: "bg-cyan-400",
};

// ── ICONS ─────────────────────────────────────────────────────────────────────
const iconProps = { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

const IconGithub = () => (
  <svg {...iconProps}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
  </svg>
);
const IconArrow = () => (
  <svg {...iconProps}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
);
const IconSearch = () => (
  <svg {...iconProps}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
);
const IconClose = () => (
  <svg {...iconProps}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
);

// ── SMALL PIECES ──────────────────────────────────────────────────────────────
const TagPill = ({ tag }) => (
  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-[9px] font-bold uppercase tracking-widest ${tagStyles[tag] || "text-gray-400 bg-gray-400/10 border-gray-400/20"}`}>
    <span className={`w-1 h-1 rounded-full ${tagDotStyles[tag] || "bg-gray-400"}`} />
    {tag}
  </span>
);

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050a18]";

// ── PROJECT CARD ──────────────────────────────────────────────────────────────
const ProjectCard = ({ project, index }) => {
  const f = project.featured;

  return (
    <article
      className={`project-card group relative flex flex-col overflow-hidden rounded-2xl bg-[#0b1428]/70 backdrop-blur-xl border border-white/[0.07] hover:border-indigo-500/40 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(99,102,241,0.35)] transition-all duration-300 ${f ? "md:col-span-2 md:flex-row" : ""}`}
    >
      {/* Screenshot */}
      <div className={`relative overflow-hidden flex-shrink-0 ${f ? "h-52 md:h-auto md:w-[52%]" : "h-48 md:h-52"}`}>
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0f1e3a] via-[#0b1428] to-[#1a0f2e]">
            <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400 opacity-80">
              {project.title}
            </span>
          </div>
        )}
        <div className={`absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0b1428]/90 via-transparent to-transparent ${f ? "md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#0b1428]/90" : ""}`} />

        {/* Index + badges */}
        <span className="absolute top-3 left-3 px-2 py-1 rounded-md bg-black/40 backdrop-blur border border-white/10 text-[10px] font-mono text-white/50">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="absolute top-3 right-3 flex gap-1.5">
          {f && (
            <span className="px-2 py-1 rounded-md bg-indigo-500/20 backdrop-blur border border-indigo-400/30 text-[9px] font-bold uppercase tracking-widest text-indigo-300">
              Featured
            </span>
          )}
          {project.status && (
            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-500/15 backdrop-blur border border-emerald-400/30 text-[9px] font-bold uppercase tracking-widest text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {project.status}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={`flex flex-col gap-3 p-5 md:p-6 flex-1 ${f ? "md:p-8 md:justify-center" : ""}`}>
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">
          Full-Stack · {project.type}
        </span>

        <h3 className={`font-bold text-white leading-snug ${f ? "text-xl md:text-2xl" : "text-lg"}`}>
          {/* Stretched link: the whole card is clickable */}
          <Link
            to={project.liveUrl}
            className={`no-underline text-white after:absolute after:inset-0 after:content-[''] rounded ${focusRing}`}
          >
            {project.title}
          </Link>
        </h3>

        <p className="text-xs md:text-sm text-gray-500 leading-relaxed">{project.description}</p>

        <ul className="flex flex-col gap-1.5 my-1">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-xs text-gray-400">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-indigo-400 flex-shrink-0" />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => <TagPill key={tag} tag={tag} />)}
        </div>

        {/* Actions (z-10 keeps them clickable above the stretched link) */}
        <div className="relative z-10 flex flex-wrap items-center gap-2 mt-auto pt-3">
          <Link
            to={project.liveUrl}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-bold text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 hover:bg-indigo-500/25 hover:border-indigo-500/50 transition-all duration-200 no-underline whitespace-nowrap ${focusRing}`}
          >
            View Details
            <span className="transition-transform duration-200 group-hover:translate-x-0.5"><IconArrow /></span>
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} ${project.githubLabel || "GitHub"} repository (opens in a new tab)`}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-bold text-gray-400 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all duration-200 no-underline whitespace-nowrap ${focusRing}`}
            >
              <IconGithub /> {project.githubLabel || "GitHub"}
            </a>
          )}

          {project.backendUrl && (
            <a
              href={project.backendUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} backend repository (opens in a new tab)`}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-bold text-gray-400 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all duration-200 no-underline whitespace-nowrap ${focusRing}`}
            >
              <IconGithub /> Backend
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
const Projects = () => {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const searchRef = useRef(null);

  const [activeTag, setActiveTag] = useState("All");
  const [query, setQuery] = useState("");

  // Filter chips: unique tags, most used first, with counts
  const tagCounts = useMemo(() => {
    const counts = {};
    projects.forEach((p) => p.tags.forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
    return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchTag = activeTag === "All" || p.tags.includes(activeTag);
      const matchQuery =
        !q ||
        [p.title, p.type, p.description, ...p.tags, ...p.highlights].join(" ").toLowerCase().includes(q);
      return matchTag && matchQuery;
    });
  }, [activeTag, query]);

  const hasFilters = activeTag !== "All" || query.trim() !== "";
  const clearFilters = () => { setActiveTag("All"); setQuery(""); };

  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero intro animation
  useEffect(() => {
    if (reduceMotion) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".proj-badge", { y: -18, opacity: 0, duration: 0.55 })
        .from(".proj-word",  { y: 55,  opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.2")
        .from(".proj-desc",  { y: 24,  opacity: 0, duration: 0.6 }, "-=0.3")
        .from(".proj-tools", { y: 20,  opacity: 0, duration: 0.5 }, "-=0.3");
    }, heroRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  // Re-animate cards whenever the filtered list changes
  useEffect(() => {
    if (reduceMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.09, ease: "power3.out", clearProps: "transform,opacity" }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [filtered, reduceMotion]);

  // Press "/" to focus the search box
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="text-white min-h-screen">
      {/* ── HERO + TOOLBAR ── */}
      <section ref={heroRef} className="px-5 sm:px-10 md:px-16 lg:px-20 pt-24 pb-8 md:pb-10">
        <div className="max-w-6xl mx-auto">
          <div className="proj-badge inline-flex items-center gap-2.5 border-b border-white/10 pb-2 mb-6 md:mb-8">
            <div className="w-6 h-px bg-white/30" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-white/40 font-bold">Curated Work</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold leading-none tracking-tighter mb-4 md:mb-5">
            <span className="proj-word inline-block text-white">Featured</span>{" "}
            <span className="proj-word inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Projects</span>
            <span className="proj-word inline-block text-indigo-400">.</span>
          </h1>

          <p className="proj-desc text-sm md:text-base text-gray-500 leading-relaxed max-w-md mb-8">
            A selection of architectural digital experiences built with performance,
            scalability, and aesthetic precision in mind.
          </p>

          {/* Toolbar */}
          <div className="proj-tools flex flex-col gap-4">
            <div className="relative max-w-md">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"><IconSearch /></span>
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, tech, features…"
                aria-label="Search projects"
                className={`w-full pl-10 pr-20 py-2.5 rounded-xl text-xs text-white placeholder-white/25 bg-white/[0.04] border border-white/10 hover:border-white/20 focus:border-indigo-400/50 transition-colors [&::-webkit-search-cancel-button]:hidden ${focusRing}`}
              />
              {query ? (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded text-white/40 hover:text-white ${focusRing}`}
                >
                  <IconClose />
                </button>
              ) : (
                <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded border border-white/10 text-[10px] font-mono text-white/25">/</kbd>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by technology">
              {[["All", projects.length], ...tagCounts].map(([tag, count]) => {
                const active = activeTag === tag;
                return (
                  <button
                    key={tag}
                    onClick={() => setActiveTag(tag)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-bold transition-all duration-200 ${focusRing} ${
                      active
                        ? "text-white bg-indigo-500/25 border-indigo-400/50"
                        : "text-gray-400 bg-white/[0.03] border-white/10 hover:text-white hover:border-white/25"
                    }`}
                  >
                    {tag}
                    <span className={`text-[9px] font-mono ${active ? "text-indigo-200" : "text-white/25"}`}>{count}</span>
                  </button>
                );
              })}

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold text-white/40 hover:text-white transition-colors ${focusRing}`}
                >
                  <IconClose /> Clear all
                </button>
              )}
            </div>

            <p className="text-[11px] text-white/30" aria-live="polite">
              Showing <span className="text-white/60 font-bold">{filtered.length}</span> of {projects.length} projects
              {activeTag !== "All" && <> · <span className="text-white/60">{activeTag}</span></>}
              {query.trim() && <> · “<span className="text-white/60">{query.trim()}</span>”</>}
            </p>
          </div>
        </div>
      </section>

      {/* ── GRID ── */}
      <section className="px-5 sm:px-10 md:px-16 lg:px-20 pb-24 md:pb-32">
        <div className="max-w-6xl mx-auto">
          <div ref={gridRef} className="projects-grid grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-4 md:gap-5">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-4 text-center py-20 rounded-2xl border border-dashed border-white/10 bg-white/[0.02]">
              <span className="text-white/20"><IconSearch /></span>
              <p className="text-sm text-gray-400 font-bold">No projects match your search</p>
              <p className="text-xs text-gray-600 max-w-xs">Try a different keyword or technology, or clear your filters.</p>
              <button
                onClick={clearFilters}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[11px] font-bold text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 hover:bg-indigo-500/25 transition-all ${focusRing}`}
              >
                Clear filters
              </button>
            </div>
          )}

          {/* More on GitHub */}
          <div className="flex flex-col items-center gap-4 mt-14 md:mt-20">
            <p className="text-xs text-white/25">Want to see more?</p>
            <a
              href="https://github.com/siyadtwerhill"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-xs font-bold text-white/50 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:text-white hover:border-white/20 transition-all duration-200 no-underline tracking-wide ${focusRing}`}
            >
              View all on GitHub <IconGithub />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;