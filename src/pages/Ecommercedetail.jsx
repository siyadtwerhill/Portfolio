import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import {
  useDetailAnimations,
  DetailHero,
  StatsRow,
  Section,
  SectionLabel,
  Panel,
  FeatureList,
  StackTable,
  DetailFooter,
  IconChevronLeft,
  IconChevronRight,
  featureIconProps,
} from "../components/ProjectDetailKit";

import imgStorefront from "../assets/ecom-storefront.png";
import imgAdmin from "../assets/ecom-admin.png";
import imgVendor from "../assets/ecom-vendor.png";

const FRONTEND_REPO = "https://github.com/siyadtwerhill/E_commarce_site_front";
const BACKEND_REPO = "https://github.com/siyadtwerhill/E_commarce_backend_by_yae";
const repoButtons = [
  { label: "Frontend repo", href: FRONTEND_REPO },
  { label: "Backend repo", href: BACKEND_REPO },
];

// ── DATA ──────────────────────────────────────────────────────────────────────
const slides = [
  {
    img: imgStorefront,
    label: "Storefront",
    desc: "ShopHub marketplace — product listing with category filters, price range, search, and cart flow.",
  },
  {
    img: imgVendor,
    label: "Vendor Portal",
    desc: "Ma Ma Store vendor dashboard — earnings overview, active products, pending orders, and monthly chart.",
  },
  {
    img: imgAdmin,
    label: "Admin Panel",
    desc: "AdminOS super-admin panel — total revenue, user count, active vendors, and sales overview.",
  },
];

const stats = [
  { value: "3", label: "Portals" },
  { value: "10+", label: "API endpoints" },
  { value: "PHP 8.1", label: "Runtime" },
  { value: "React 19", label: "UI layer" },
];

const features = [
  {
    icon: (
      <svg {...featureIconProps}>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: "Token Authentication",
    desc: "Sanctum-secured API tokens protect every endpoint. Axios interceptors attach auth headers automatically on the frontend.",
  },
  {
    icon: (
      <svg {...featureIconProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    title: "Three-Portal Architecture",
    desc: "Distinct UIs for customers (ShopHub storefront), vendors (earnings & product management), and super-admins (AdminOS panel).",
  },
  {
    icon: (
      <svg {...featureIconProps}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    title: "Eloquent ORM",
    desc: "Fully reproducible schema via migrations, factories, and seeders. Clean relationships for products, orders, vendors, and users.",
  },
  {
    icon: (
      <svg {...featureIconProps}>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Decoupled Architecture",
    desc: "Frontend and backend are independent repos. The REST API is the only contract — UI can be replaced or scaled independently.",
  },
];

const stack = [
  ["UI", "React 19", "Component SPA"],
  ["Build", "Vite 8", "HMR + bundling"],
  ["Routing", "RR v7", "Client navigation"],
  ["Style", "Tailwind v4", "Utility CSS"],
  ["HTTP", "Axios", "API client"],
  ["API", "Laravel 10", "REST framework"],
  ["Auth", "Sanctum", "Token auth"],
  ["ORM", "Eloquent", "DB + migrations"],
];

// ── SCREENSHOT GALLERY ────────────────────────────────────────────────────────
const arrowStyle = {
  background: "rgba(0,0,0,0.45)",
  border: "1px solid var(--line)",
  color: "var(--ink)",
};

const ScreenshotGallery = () => {
  const [active, setActive] = useState(0);
  const imgRef = useRef(null);

  const go = (next) => {
    const el = imgRef.current;
    if (!el || next === active) return;
    gsap.to(el, {
      opacity: 0,
      y: 8,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => {
        setActive(next);
        gsap.fromTo(
          el,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }
        );
      },
    });
  };

  const prev = () => go((active - 1 + slides.length) % slides.length);
  const next = () => go((active + 1) % slides.length);
  const s = slides[active];

  return (
    <div className="sheet rounded-2xl overflow-hidden" style={{ border: "1px solid var(--line)" }}>
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "20/9" }}>
        <img ref={imgRef} src={s.img} alt={s.label} className="w-full h-full object-cover object-top" />
        <button
          onClick={prev}
          aria-label="Previous screenshot"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
          style={arrowStyle}
        >
          <IconChevronLeft />
        </button>
        <button
          onClick={next}
          aria-label="Next screenshot"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
          style={arrowStyle}
        >
          <IconChevronRight />
        </button>
        <span
          className="absolute top-3 right-3 px-2.5 py-1 rounded-md font-mono text-[11px]"
          style={{ background: "rgba(0,0,0,0.45)", border: "1px solid var(--line)", color: "var(--muted)" }}
        >
          {active + 1} / {slides.length}
        </span>
      </div>

      <div className="px-5 py-4">
        <p className="font-mono text-xs mb-1" style={{ color: "var(--brass)" }}>
          {s.label}
        </p>
        <p className="text-sm leading-relaxed max-w-2xl" style={{ color: "var(--muted)" }}>
          {s.desc}
        </p>
      </div>

      <div className="px-5 pb-5 grid grid-cols-3 gap-2">
        {slides.map((sl, i) => (
          <button
            key={sl.label}
            onClick={() => go(i)}
            aria-label={`Show ${sl.label}`}
            className="relative rounded-lg overflow-hidden transition-opacity duration-200"
            style={{
              aspectRatio: "20/9",
              border: `1px solid ${i === active ? "var(--brass)" : "var(--line)"}`,
              opacity: i === active ? 1 : 0.5,
            }}
          >
            <img src={sl.img} alt="" className="w-full h-full object-cover object-top" />
          </button>
        ))}
      </div>
    </div>
  );
};

// ── PAGE ──────────────────────────────────────────────────────────────────────
const EcommerceDetail = () => {
  const rootRef = useDetailAnimations();

  return (
    <div ref={rootRef} className="min-h-screen" style={{ color: "var(--ink)" }}>
      <DetailHero
        status="Full-stack — 2024"
        titleLead="A three-portal marketplace."
        titleAccent="Storefront, vendors, admin."
        description="A full-stack e-commerce system with a ShopHub customer storefront, a vendor management dashboard, and an AdminOS super-admin panel. A React 19 SPA talks to a Laravel 10 REST API secured with Sanctum token auth."
        tags={["React", "Vite", "Tailwind", "Axios", "Laravel", "PHP", "Sanctum", "MySQL"]}
        buttons={repoButtons}
      />

      <StatsRow stats={stats} />

      <Section>
        <SectionLabel>Screenshots</SectionLabel>
        <ScreenshotGallery />
      </Section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Panel>
            <SectionLabel>Key features</SectionLabel>
            <FeatureList items={features} />
          </Panel>
          <Panel className="self-start">
            <SectionLabel>Tech stack</SectionLabel>
            <StackTable rows={stack} />
          </Panel>
        </div>
      </Section>

      <DetailFooter buttons={repoButtons} />
    </div>
  );
};

export default EcommerceDetail;