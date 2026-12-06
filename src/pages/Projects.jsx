import React, { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { Link } from "react-router-dom";
// Use your specific asset path
import imgStorefront from "../assets/ecom-storefront.png";
import taskFlow from "../assets/taskflow.png";
import imgSolvera from "../assets/solvera-dashboard.png";

// ── STYLE HELPERS (use the same tokens as the home page) ─────────────────────
const brassSoft = "color-mix(in srgb, var(--brass) 14%, transparent)";
const brassLine = "color-mix(in srgb, var(--brass) 45%, transparent)";
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brass)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]";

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

// ── ICONS ─────────────────────────────────────────────────────────────────────
const ip = { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const IconGithub = () => (
  <svg {...ip}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
  </svg>
);
const IconArrow = () => (<svg {...ip}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>);
const IconSearch = () => (<svg {...ip}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>);
const IconClose = () => (<svg {...ip}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>);

// ── SMALL PIECES ──────────────────────────────────────────────────────────────
const TagPill = ({ tag }) => (
  <span
    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md font-mono text-[9px] uppercase tracking-widest"
    style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
  >
    <span className="w-1 h-1 rounded-full" style={{ background: "var(--brass)" }} />
    {tag}
  </span>
);

const ghostBtn =
  "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-medium transition-colors duration-200 no-underline whitespace-nowrap hover:text-[var(--ink)] hover:bg-white/5";

// ── PROJECT CARD ──────────────────────────────────────────────────────────────
const ProjectCard = ({ project, index }) => {
  const f = project.featured;

  return (
    <article
      className={`project-card sheet group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brass)] ${f ? "md:col-span-2 md:flex-row" : ""}`}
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
          <div className="w-full h-full flex items-center justify-center" style={{ background: brassSoft }}>
            <span className="text-3xl" style={{ color: "var(--brass)" }}>{project.title}</span>
          </div>
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to top, var(--bg), transparent 55%)", opacity: 0.85 }}
        />

        <span
          className="absolute top-3 left-3 px-2 py-1 rounded-md backdrop-blur font-mono text-[10px]"
          style={{ border: "1px solid var(--line)", background: "color-mix(in srgb, var(--bg) 70%, transparent)", color: "var(--muted)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="absolute top-3 right-3 flex gap-1.5">
          {f && (
            <span
              className="px-2 py-1 rounded-md backdrop-blur font-mono text-[9px] uppercase tracking-widest"
              style={{ color: "var(--brass)", border: `1px solid ${brassLine}`, background: brassSoft }}
            >
              Featured
            </span>
          )}
          {project.status && (
            <span
              className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md backdrop-blur font-mono text-[9px] uppercase tracking-widest"
              style={{ color: "#34d399", border: "1px solid color-mix(in srgb, #34d399 35%, transparent)", background: "color-mix(in srgb, #34d399 12%, transparent)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#34d399" }} />
              {project.status}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={`flex flex-col gap-3 p-5 md:p-6 flex-1 ${f ? "md:p-8 md:justify-center" : ""}`}>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--muted)" }}>
          Full-Stack · {project.type}
        </span>

        <h3 className={`font-semibold leading-snug ${f ? "text-xl md:text-2xl" : "text-lg"}`}>
          {/* Stretched link: the whole card is clickable */}
          <Link
            to={project.liveUrl}
            className={`no-underline after:absolute after:inset-0 after:content-[''] rounded ${focusRing}`}
            style={{ color: "var(--ink)" }}
          >
            {project.title}
          </Link>
        </h3>

        <p className="text-xs md:text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{project.description}</p>

        <ul className="flex flex-col gap-1.5 my-1">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-xs" style={{ color: "var(--muted)" }}>
              <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: "var(--brass)" }} />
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
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[11px] font-medium transition-opacity duration-200 hover:opacity-90 no-underline whitespace-nowrap ${focusRing}`}
            style={{ background: "var(--brass)", color: "var(--bg)" }}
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
              className={`${ghostBtn} ${focusRing}`}
              style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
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
              className={`${ghostBtn} ${focusRing}`}
              style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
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
        !q || [p.title, p.type, p.description, ...p.tags, ...p.highlights].join(" ").toLowerCase().includes(q);
      return matchTag && matchQuery;
    });
  }, [activeTag, query]);

  const hasFilters = activeTag !== "All" || query.trim() !== "";
  const clearFilters = () => { setActiveTag("All"); setQuery(""); };

  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduceMotion) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".proj-item", { y: 30, opacity: 0, stagger: 0.12, duration: 0.8 });
    }, heroRef);
    return () => ctx.revert();
  }, [reduceMotion]);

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
    <div>
      {/* ── HERO + TOOLBAR ── */}
      <section ref={heroRef} className="px-6 md:px-16 pt-28 md:pt-32 pb-8 md:pb-10">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          <p className="proj-item annotation w-fit">[ Curated work ]</p>

          <h1 className="proj-item text-4xl md:text-6xl leading-tight tracking-tight" style={{ color: "var(--ink)" }}>
            Featured <span style={{ color: "var(--brass)" }}>projects.</span>
          </h1>

          <p className="proj-item text-sm md:text-base leading-relaxed max-w-md" style={{ color: "var(--muted)" }}>
            A selection of architectural digital experiences built with performance,
            scalability, and aesthetic precision in mind.
          </p>

          {/* Toolbar */}
          <div className="proj-item flex flex-col gap-4 mt-2">
            <div className="relative max-w-md">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--muted)" }}>
                <IconSearch />
              </span>
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, tech, features…"
                aria-label="Search projects"
                className={`w-full pl-10 pr-20 py-2.5 rounded-lg text-xs bg-transparent placeholder:text-[var(--muted)] transition-colors focus:border-[var(--brass)] [&::-webkit-search-cancel-button]:hidden ${focusRing}`}
                style={{ border: "1px solid var(--line)", color: "var(--ink)" }}
              />
              {query ? (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:text-[var(--ink)] ${focusRing}`}
                  style={{ color: "var(--muted)" }}
                >
                  <IconClose />
                </button>
              ) : (
                <kbd
                  className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded font-mono text-[10px]"
                  style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
                >
                  /
                </kbd>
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
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors duration-200 hover:text-[var(--ink)] ${focusRing}`}
                    style={{
                      border: `1px solid ${active ? brassLine : "var(--line)"}`,
                      background: active ? brassSoft : "transparent",
                      color: active ? "var(--ink)" : "var(--muted)",
                    }}
                  >
                    {tag}
                    <span className="text-[9px]" style={{ color: active ? "var(--brass)" : "var(--muted)" }}>{count}</span>
                  </button>
                );
              })}

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider hover:text-[var(--ink)] transition-colors ${focusRing}`}
                  style={{ color: "var(--muted)" }}
                >
                  <IconClose /> Clear all
                </button>
              )}
            </div>

            <p className="font-mono text-[11px]" style={{ color: "var(--muted)" }} aria-live="polite">
              Showing <span style={{ color: "var(--ink)" }}>{filtered.length}</span> of {projects.length} projects
              {activeTag !== "All" && <> · <span style={{ color: "var(--ink)" }}>{activeTag}</span></>}
              {query.trim() && <> · “<span style={{ color: "var(--ink)" }}>{query.trim()}</span>”</>}
            </p>
          </div>
        </div>
      </section>

      {/* ── GRID ── */}
      <section className="px-6 md:px-16 pb-24 md:pb-32">
        <div className="max-w-6xl mx-auto">
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-4 md:gap-5">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="frame flex flex-col items-center gap-4 text-center py-20">
              <span style={{ color: "var(--muted)" }}><IconSearch /></span>
              <p className="text-sm font-semibold" style={{ color: "var(--ink)" }}>No projects match your search</p>
              <p className="text-xs max-w-xs" style={{ color: "var(--muted)" }}>
                Try a different keyword or technology, or clear your filters.
              </p>
              <button
                onClick={clearFilters}
                className={`px-5 py-2.5 rounded-lg text-xs font-medium transition-opacity hover:opacity-90 ${focusRing}`}
                style={{ background: "var(--brass)", color: "var(--bg)" }}
              >
                Clear filters
              </button>
            </div>
          )}

          <div className="flex flex-col items-center gap-4 mt-14 md:mt-20">
            <p className="annotation">[ Want to see more? ]</p>
            <a
              href="https://github.com/siyadtwerhill"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-sm font-medium transition-colors duration-200 no-underline hover:bg-white/5 ${focusRing}`}
              style={{ border: "1px solid var(--line)", color: "var(--ink)" }}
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