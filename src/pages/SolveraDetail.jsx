import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import imgSolvera from "../assets/solvera-dashboard.png";

gsap.registerPlugin(ScrollTrigger);

const FRONTEND_REPO = "https://github.com/siyadtwerhill/Solovra_web_frontend";

// ── ICONS ─────────────────────────────────────────────────────────────────────
const IconArrowLeft = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
  </svg>
);

const IconGithub = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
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
  React:    "text-sky-400 bg-sky-400/10 border border-sky-400/25",
  Vite:     "text-yellow-400 bg-yellow-400/10 border border-yellow-400/25",
  Tailwind: "text-indigo-400 bg-indigo-400/10 border border-indigo-400/25",
  Laravel:  "text-orange-400 bg-orange-400/10 border border-orange-400/25",
  PHP:      "text-violet-400 bg-violet-400/10 border border-violet-400/25",
  Sanctum:  "text-rose-400 bg-rose-400/10 border border-rose-400/25",
  Spatie:   "text-pink-400 bg-pink-400/10 border border-pink-400/25",
  MySQL:    "text-blue-400 bg-blue-400/10 border border-blue-400/25",
};
const tagDots = {
  React: "bg-sky-400", Vite: "bg-yellow-400", Tailwind: "bg-indigo-400", Laravel: "bg-orange-400",
  PHP: "bg-violet-400", Sanctum: "bg-rose-400", Spatie: "bg-pink-400", MySQL: "bg-blue-400",
};

const Tag = ({ label }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${tagStyles[label] || "text-gray-400 bg-gray-400/10 border border-gray-400/20"}`}>
    <span className={`w-1.5 h-1.5 rounded-full ${tagDots[label] || "bg-gray-400"}`} />
    {label}
  </span>
);

// ── HELPERS ───────────────────────────────────────────────────────────────────
const SectionLabel = ({ children }) => (
  <div className="inline-flex items-center gap-2.5 border-b border-white/10 pb-2 mb-6">
    <div className="w-5 h-px bg-white/30" />
    <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">{children}</span>
  </div>
);

const StatCard = ({ value, label, accent }) => (
  <div className="flex flex-col gap-1 p-4 md:p-5 rounded-2xl bg-[#0b1428]/70 border border-white/[0.07] backdrop-blur-xl">
    <span className={`text-2xl md:text-3xl font-extrabold tracking-tight ${accent}`}>{value}</span>
    <span className="text-[11px] text-gray-500 uppercase tracking-wider font-bold">{label}</span>
  </div>
);

const FeatureRow = ({ n, title, desc }) => (
  <div className="flex gap-4 items-start py-4 border-b border-white/[0.05] last:border-0">
    <div className="w-8 h-8 flex-shrink-0 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-[11px] font-bold font-mono">
      {String(n).padStart(2, "0")}
    </div>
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

// ── DATA ──────────────────────────────────────────────────────────────────────
const roles = [
  {
    who: "Shop Owner", dot: "bg-emerald-400",
    text: "Registers a shop, subscribes to a plan, and gets a full back-office: products with variants, suppliers and purchase orders, branch management, staff roles and permissions, expense tracking with cash registers, and financial reporting, all from one dashboard.",
  },
  {
    who: "Staff / Branch Head", dot: "bg-sky-400",
    text: "Logs in with an account code and gets a sidebar filtered to their permissions and branch. Operates the POS, processes customer returns, manages cash registers, and sees only their branch's data, enforced server-side.",
  },
  {
    who: "Super Admin", dot: "bg-violet-400",
    text: "Manages the platform itself: creates plans and modules, activates shops, reviews payments, and controls which features each plan unlocks.",
  },
];

const features = [
  { title: "Multi-Tenant Architecture", desc: "Every row is scoped to a shop_owner_id. A ResolvesShop trait and branch-locked middleware ensure one tenant's data is never accessible to another, regardless of role." },
  { title: "Role & Permission System", desc: "Team-scoped permissions per shop using Spatie Laravel Permission. Staff get granular permissions (e.g. returns.create, cash_registers.open) assigned through a visual role matrix, and new permissions seed automatically on deploy." },
  { title: "Subscription & Plan System", desc: "Shops subscribe to plans that unlock modules. The /user endpoint returns a live feature map so the sidebar, page routes, and API endpoints show or hide based on the active plan and feature flags." },
  { title: "POS with Cash Register Integration", desc: "Product scanning, variant selection, discounts, and multi-payment support. Cash sales debit the open drawer, and open/close events record an expected vs. counted difference in an immutable audit log." },
  { title: "Returns & Refund Flow", desc: "Returns are created against a completed sale and move through pending, approved, and refunded states, restocking inventory on approval with an optional cash or bank refund. Each step is branch-scoped and permission-gated." },
  { title: "Expense Management with Budgets", desc: "Expenses by category, branch, and funding source (business account, cash register, owner-paid, or owner budget). Owner-paid expenses create a reimbursement obligation." },
  { title: "Inventory with Multi-Location Stock", desc: "Variants, bundles, and units with conversion factors, with per-branch stock tracking. Stock is always the sum of signed ledger movements (purchases, sales, returns, write-offs), and warehouses add a second location type." },
  { title: "Branch-Scoped Data Isolation", desc: "Every list endpoint, write operation, and permission check resolves the acting user's branch. A branch head at Branch A cannot see Branch B's sales, returns, or cash drawer data, and the backend enforces it." },
];

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
const SolveraDetail = () => {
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
    <div className="text-white min-h-screen">
      {/* HERO */}
      <section ref={heroRef} className="px-5 sm:px-10 md:px-16 lg:px-20 pt-24 pb-12 md:pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <Link to="/projects"
              className="detail-back no-underline inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/30 hover:text-white/60 transition-colors font-bold">
              <IconArrowLeft /> Back to projects
            </Link>
          </div>

          <div className="detail-badge inline-flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-emerald-500/50" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">
              Full-Stack <span className="mx-2 text-white/10">|</span> Multi-Tenant SaaS
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold leading-none tracking-tighter mb-5">
            <span className="detail-word inline-block text-white">Solvera</span>{" "}
            <span className="detail-word inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Retail</span>
            <span className="detail-word inline-block text-emerald-400">.</span>
          </h1>

          <p className="detail-sub text-sm md:text-base text-gray-500 leading-relaxed max-w-xl mb-6">
            A multi-tenant point-of-sale and business management platform for shop owners, branch
            managers, and cashiers. Owners manage inventory, staff, suppliers, and finances across
            branches, while staff operate the POS, process returns, and track cash drawers, all scoped
            to their branch with live permission enforcement.
          </p>

          <div className="detail-tags flex flex-wrap gap-2 mb-8">
            {["React","Vite","Tailwind","Laravel","PHP","Sanctum","Spatie","MySQL"].map(t => (
              <Tag key={t} label={t} />
            ))}
          </div>

          <div className="detail-btns flex flex-wrap items-center gap-3">
            <a href={FRONTEND_REPO} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[11px] font-bold text-emerald-400 bg-emerald-500/12 border border-emerald-500/30 hover:bg-emerald-500/22 hover:border-emerald-500/50 transition-all duration-200 no-underline tracking-wide">
              <IconGithub /> Frontend Repo
            </a>
            <span className="text-[10px] uppercase tracking-widest text-white/25 font-bold">
              Backend is private
            </span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-5 sm:px-10 md:px-16 lg:px-20 pb-14">
        <div className="max-w-6xl mx-auto">
          <div className="stats-row grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="stat-card"><StatCard value="3" label="User Roles" accent="text-emerald-400" /></div>
            <div className="stat-card"><StatCard value="80+" label="REST Endpoints" accent="text-sky-400" /></div>
            <div className="stat-card"><StatCard value="Multi" label="Tenant" accent="text-violet-400" /></div>
            <div className="stat-card"><StatCard value="Branch" label="Scoped Data" accent="text-orange-400" /></div>
          </div>
        </div>
      </section>

      {/* SCREENSHOT */}
      <section className="px-5 sm:px-10 md:px-16 lg:px-20 pb-16">
        <div className="max-w-6xl mx-auto reveal-section">
          <SectionLabel>Screenshot</SectionLabel>
          <div className="rounded-2xl overflow-hidden bg-[#0b1428]/70 backdrop-blur-xl border border-white/[0.07]">
            <img src={imgSolvera} alt="Solvera Retail dashboard" className="w-full h-auto block" />
            <div className="px-5 py-4 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Shop Owner Dashboard</span>
              <span className="text-xs text-gray-500 ml-2">Sales summary, trend chart, date range and branch filters.</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-5 sm:px-10 md:px-16 lg:px-20 pb-16">
        <div className="max-w-6xl mx-auto reveal-section">
          <SectionLabel>How It Works</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
            {roles.map((r) => (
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
              {features.map((f, i) => (
                <FeatureRow key={f.title} n={i + 1} title={f.title} desc={f.desc} />
              ))}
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
              <StackRow layer="Style" tech="Tailwind v3" purpose="Utility CSS + tokens" color="text-indigo-400" />
              <StackRow layer="HTTP" tech="Axios / Fetch" purpose="API client" color="text-cyan-400" />
              <StackRow layer="API" tech="Laravel 11" purpose="REST framework" color="text-orange-400" />
              <StackRow layer="Auth" tech="Sanctum" purpose="Bearer token auth" color="text-rose-400" />
              <StackRow layer="RBAC" tech="Spatie" purpose="Team-scoped permissions" color="text-pink-400" />
              <StackRow layer="ORM" tech="Eloquent" purpose="DB access" color="text-violet-400" />
              <StackRow layer="DB" tech="MySQL 8" purpose="Multi-tenant data" color="text-blue-400" />
              <StackRow layer="Plans" tech="Custom" purpose="Feature gating per shop" color="text-emerald-400" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <section className="px-5 sm:px-10 md:px-16 lg:px-20 pb-28">
        <div className="max-w-6xl mx-auto reveal-section">
          <div className="flex flex-col items-center gap-5 text-center">
            <p className="text-xs text-white/20 uppercase tracking-widest font-bold">Explore the code</p>
            <a href={FRONTEND_REPO} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 hover:bg-emerald-500/20 hover:border-emerald-500/45 transition-all duration-200 no-underline tracking-wide">
              <IconGithub /> Frontend Repo <IconExternal />
            </a>
            <Link to="/projects" className="mt-2 no-underline inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-white/20 hover:text-white/50 transition-colors font-bold">
              <IconArrowLeft /> Back to all projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolveraDetail;