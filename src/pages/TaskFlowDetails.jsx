import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ── ICONS ─────────────────────────────────────────────────────────────────────
const IconGithub = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
  </svg>
);
const IconArrowLeft = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
  </svg>
);
const IconExternal = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

// ── TAGS ──────────────────────────────────────────────────────────────────────
const tagStyles = {
  React:      "text-sky-400 bg-sky-400/10 border border-sky-400/25",
  Vite:       "text-yellow-400 bg-yellow-400/10 border border-yellow-400/25",
  Tailwind:   "text-indigo-400 bg-indigo-400/10 border border-indigo-400/25",
  Axios:      "text-cyan-400 bg-cyan-400/10 border border-cyan-400/25",
  FastAPI:    "text-emerald-400 bg-emerald-400/10 border border-emerald-400/25",
  Python:     "text-yellow-300 bg-yellow-300/10 border border-yellow-300/25",
  PostgreSQL: "text-blue-400 bg-blue-400/10 border border-blue-400/25",
  JWT:        "text-rose-400 bg-rose-400/10 border border-rose-400/25",
  WebSockets: "text-violet-400 bg-violet-400/10 border border-violet-400/25",
};

const tagDots = {
  React:      "bg-sky-400",
  Vite:       "bg-yellow-400",
  Tailwind:   "bg-indigo-400",
  Axios:      "bg-cyan-400",
  FastAPI:    "bg-emerald-400",
  Python:     "bg-yellow-300",
  PostgreSQL: "bg-blue-400",
  JWT:        "bg-rose-400",
  WebSockets: "bg-violet-400",
};

const Tag = ({ label }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${tagStyles[label] || "text-gray-400 bg-gray-400/10 border border-gray-400/20"}`}>
    <span className={`w-1.5 h-1.5 rounded-full ${tagDots[label] || "bg-gray-400"}`} />
    {label}
  </span>
);

// ── HELPERS ───────────────────────────────────────────────────────────────────
const StatCard = ({ value, label, accent }) => (
  <div className="flex flex-col gap-1 p-4 md:p-5 rounded-2xl bg-[#0b1428]/70 border border-white/[0.07] backdrop-blur-xl">
    <span className={`text-2xl md:text-3xl font-extrabold tracking-tight ${accent}`}>{value}</span>
    <span className="text-[11px] text-gray-500 uppercase tracking-wider font-bold">{label}</span>
  </div>
);

const FeatureRow = ({ icon, title, desc }) => (
  <div className="flex gap-4 items-start py-4 border-b border-white/[0.05] last:border-0">
    <div className="w-8 h-8 flex-shrink-0 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">{icon}</div>
    <div>
      <p className="text-sm font-bold text-white mb-0.5">{title}</p>
      <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const StackRow = ({ layer, tech, purpose, color }) => (
  <div className="grid grid-cols-3 gap-4 py-3.5 border-b border-white/[0.05] last:border-0">
    <span className="text-[10px] uppercase tracking-widest text-white/20 font-bold pt-0.5">{layer}</span>
    <span className={`text-sm font-bold ${color}`}>{tech}</span>
    <span className="text-gray-500 text-xs leading-relaxed">{purpose}</span>
  </div>
);

const SectionLabel = ({ children }) => (
  <div className="inline-flex items-center gap-2.5 border-b border-white/10 pb-2 mb-6">
    <div className="w-5 h-px bg-white/30" />
    <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">{children}</span>
  </div>
);

const svgProps = { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2 };

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
const TaskFlowDetail = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".detail-back",  { x: -20, opacity: 0, duration: 0.6 })
        .from(".detail-badge", { x: -10, opacity: 0, duration: 0.6 }, "-=0.3")
        .from(".detail-word",  { y: 60,  opacity: 0, duration: 0.75, stagger: 0.08 }, "-=0.25")
        .from(".detail-sub",   { y: 20,  opacity: 0, duration: 0.55 }, "-=0.3")
        .from(".detail-tags",  { y: 15,  opacity: 0, duration: 0.45 }, "-=0.25")
        .from(".detail-btns",  { y: 15,  opacity: 0, duration: 0.45 }, "-=0.2");
    }, heroRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal-section").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          y: 50, opacity: 0, duration: 0.75, ease: "power3.out",
        });
      });
      gsap.from(".stat-card", {
        scrollTrigger: { trigger: ".stats-row", start: "top 88%", toggleActions: "play none none reset" },
        y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out",
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="text-white min-h-screen pt-6">
      {/* HERO */}
      <section ref={heroRef} className="px-5 sm:px-10 md:px-16 lg:px-20 pt-20 pb-12 md:pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Navigation Row */}
          <div className="mb-12">
            <Link to="/projects"
              className="detail-back no-underline inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/30 hover:text-white/60 transition-colors font-bold">
              <IconArrowLeft /> Back to projects
            </Link>
          </div>

          {/* Project Badge */}
          <div className="detail-badge inline-flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-emerald-500/50" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">
              Full-Stack <span className="mx-2 text-white/10">|</span> Real-Time
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold leading-none tracking-tighter mb-5">
            <span className="detail-word inline-block text-white">TaskFlow</span>{" "}
            <span className="detail-word inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400">Learning Hub</span>
            <span className="detail-word inline-block text-emerald-400">.</span>
          </h1>

          <p className="detail-sub text-sm md:text-base text-gray-500 leading-relaxed max-w-xl mb-6">
            A full-stack classroom task management platform for teachers, students, and independent
            learners. Teachers create virtual classrooms, assign tasks with priorities and due dates,
            and monitor progress in real time. Students join rooms with a code, build daily streaks,
            and compete on leaderboards, with everything updating live over WebSockets.
          </p>

          <div className="detail-tags flex flex-wrap gap-2 mb-8">
            {["React","Vite","Tailwind","Axios","FastAPI","Python","PostgreSQL","JWT","WebSockets"].map(t => (
              <Tag key={t} label={t} />
            ))}
          </div>

          <div className="detail-btns flex flex-wrap gap-3">
            <a href="https://github.com/siyadtwerhill/Learning_Hub" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[11px] font-bold text-emerald-400 bg-emerald-500/12 border border-emerald-500/30 hover:bg-emerald-500/22 hover:border-emerald-500/50 transition-all duration-200 no-underline tracking-wide">
              <IconGithub /> Source Code
            </a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-5 sm:px-10 md:px-16 lg:px-20 pb-14">
        <div className="max-w-6xl mx-auto">
          <div className="stats-row grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="stat-card"><StatCard value="3" label="User Roles" accent="text-emerald-400" /></div>
            <div className="stat-card"><StatCard value="30+" label="REST Endpoints" accent="text-sky-400" /></div>
            <div className="stat-card"><StatCard value="Live" label="WebSockets" accent="text-violet-400" /></div>
            <div className="stat-card"><StatCard value="React 18" label="UI Layer" accent="text-indigo-400" /></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-5 sm:px-10 md:px-16 lg:px-20 pb-16">
        <div className="max-w-6xl mx-auto reveal-section">
          <SectionLabel>How It Works</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
            {[
              { who: "Teacher", dot: "bg-sky-400", text: "Creates virtual classrooms, assigns tasks with priorities and due dates, and watches student progress update live on the dashboard." },
              { who: "Student", dot: "bg-emerald-400", text: "Joins a room with a code, completes daily assignments, builds streaks, and earns leaderboard points. Independent learners can also track their own tasks." },
              { who: "Admin", dot: "bg-violet-400", text: "Has a dedicated dashboard and protected routes for managing the platform." },
            ].map((r) => (
              <div key={r.who} className="p-5 md:p-6 rounded-2xl bg-[#0b1428]/70 backdrop-blur-xl border border-white/[0.07] hover:border-emerald-500/30 transition-colors duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${r.dot}`} />
                  <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">{r.who}</span>
                </div>
                <p className="text-xs md:text-sm text-gray-500 leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES + STACK */}
      <section className="px-5 sm:px-10 md:px-16 lg:px-20 pb-16">
        <div className="max-w-6xl mx-auto reveal-section">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 md:p-8 rounded-2xl bg-[#0b1428]/70 backdrop-blur-xl border border-white/[0.07]">
              <SectionLabel>Key Features</SectionLabel>
              <FeatureRow
                icon={<svg {...svgProps}><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0-3-3.87"/></svg>}
                title="Three-Role Architecture"
                desc="Distinct dashboards for teacher, student/independent, and admin. Each role has its own protected routes and UI."
              />
              <FeatureRow
                icon={<svg {...svgProps}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}
                title="JWT Auth with Silent Refresh"
                desc="Access and refresh tokens with bcrypt-hashed passwords. An Axios interceptor refreshes tokens automatically, so users are never logged out mid-session."
              />
              <FeatureRow
                icon={<svg {...svgProps}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
                title="Real-Time WebSockets"
                desc="A persistent ws:// connection per user delivers live events (task completions, join requests, streak milestones) without polling."
              />
              <FeatureRow
                icon={<svg {...svgProps}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>}
                title="Gamification"
                desc="Daily streak tracking with milestone notifications at 3, 7, 14, 30, 60, and 100 days, plus leaderboard points for completed tasks and streak bonuses."
              />
              <FeatureRow
                icon={<svg {...svgProps}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>}
                title="Async FastAPI Backend"
                desc="Fully async SQLAlchemy 2.0 with asyncpg on PostgreSQL, so HTTP requests and WebSocket connections share the event loop without blocking. The schema is created on startup."
              />
              <FeatureRow
                icon={<svg {...svgProps}><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>}
                title="Decoupled Architecture"
                desc="Frontend and backend are fully independent. The REST API (30+ endpoints, documented via Swagger UI at /docs) is the only contract between them."
              />
            </div>

            <div className="p-6 md:p-8 rounded-2xl bg-[#0b1428]/70 backdrop-blur-xl border border-white/[0.07] self-start">
              <SectionLabel>Tech Stack</SectionLabel>
              <div className="grid grid-cols-3 gap-2 mb-3">
                <span className="text-[9px] uppercase tracking-widest text-white/15 font-bold">Layer</span>
                <span className="text-[9px] uppercase tracking-widest text-white/15 font-bold">Tech</span>
                <span className="text-[9px] uppercase tracking-widest text-white/15 font-bold">Purpose</span>
              </div>
              <StackRow layer="UI" tech="React 18" purpose="Component SPA" color="text-sky-400" />
              <StackRow layer="Build" tech="Vite" purpose="Dev server + bundling" color="text-yellow-400" />
              <StackRow layer="Routing" tech="RR v6" purpose="Client navigation" color="text-indigo-400" />
              <StackRow layer="Style" tech="Tailwind v3" purpose="Utility CSS" color="text-indigo-400" />
              <StackRow layer="Forms" tech="Hook Form" purpose="Forms + toasts" color="text-pink-400" />
              <StackRow layer="HTTP" tech="Axios" purpose="API client + refresh" color="text-cyan-400" />
              <StackRow layer="API" tech="FastAPI" purpose="Async REST framework" color="text-emerald-400" />
              <StackRow layer="Auth" tech="JWT" purpose="Access + refresh tokens" color="text-rose-400" />
              <StackRow layer="ORM" tech="SQLAlchemy 2.0" purpose="Async DB access" color="text-violet-400" />
              <StackRow layer="DB" tech="PostgreSQL 16" purpose="Docker, asyncpg" color="text-blue-400" />
              <StackRow layer="Real-time" tech="WebSockets" purpose="Live events" color="text-orange-400" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <section className="px-5 sm:px-10 md:px-16 lg:px-20 pb-28">
        <div className="max-w-6xl mx-auto reveal-section">
          <div className="flex flex-col items-center gap-5 text-center">
            <p className="text-xs text-white/20 uppercase tracking-widest font-bold">Explore the code</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="https://github.com/siyadtwerhill/Learning_Hub" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 hover:bg-emerald-500/20 hover:border-emerald-500/45 transition-all duration-200 no-underline tracking-wide">
                <IconGithub /> Source Code <IconExternal />
              </a>
            </div>
            <Link to="/projects" className="mt-2 no-underline inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-white/20 hover:text-white/50 transition-colors font-bold">
              <IconArrowLeft /> Back to all projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TaskFlowDetail;