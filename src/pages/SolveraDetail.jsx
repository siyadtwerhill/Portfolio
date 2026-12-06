import React from "react";
import {
  useDetailAnimations,
  DetailHero,
  StatsRow,
  Section,
  SectionLabel,
  Panel,
  RoleCards,
  FeatureList,
  StackTable,
  DetailFooter,
} from "../components/ProjectDetailKit";
import imgSolvera from "../assets/solvera-dashboard.png";

const FRONTEND_REPO = "https://github.com/siyadtwerhill/Solovra_web_frontend";
const repoButtons = [{ label: "Frontend repo", href: FRONTEND_REPO }];

// ── DATA ──────────────────────────────────────────────────────────────────────
const stats = [
  { value: "3", label: "User roles" },
  { value: "80+", label: "REST endpoints" },
  { value: "Multi", label: "Tenant" },
  { value: "Branch", label: "Scoped data" },
];

const roles = [
  {
    who: "Shop owner",
    text: "Registers a shop, subscribes to a plan, and gets a full back-office: products with variants, suppliers and purchase orders, branch management, staff roles and permissions, expense tracking with cash registers, and financial reporting, all from one dashboard.",
  },
  {
    who: "Staff / branch head",
    text: "Logs in with an account code and gets a sidebar filtered to their permissions and branch. Operates the POS, processes customer returns, manages cash registers, and sees only their branch's data, enforced server-side.",
  },
  {
    who: "Super admin",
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

const stack = [
  ["UI", "React 18", "Component SPA"],
  ["Build", "Vite", "Dev server + bundling"],
  ["Routing", "RR v6", "Client navigation"],
  ["Style", "Tailwind v3", "Utility CSS + tokens"],
  ["HTTP", "Axios / Fetch", "API client"],
  ["API", "Laravel 11", "REST framework"],
  ["Auth", "Sanctum", "Bearer token auth"],
  ["RBAC", "Spatie", "Team-scoped permissions"],
  ["ORM", "Eloquent", "DB access"],
  ["DB", "MySQL 8", "Multi-tenant data"],
  ["Plans", "Custom", "Feature gating per shop"],
];

// ── PAGE ──────────────────────────────────────────────────────────────────────
const SolveraDetail = () => {
  const rootRef = useDetailAnimations();

  return (
    <div ref={rootRef} className="min-h-screen" style={{ color: "var(--ink)" }}>
      <DetailHero
        status="Full-stack — multi-tenant SaaS"
        titleLead="Point of sale and back-office"
        titleAccent="for shops with more than one branch."
        description="A multi-tenant POS and business management platform for shop owners, branch managers, and cashiers. Owners manage inventory, staff, suppliers, and finances across branches, while staff operate the POS, process returns, and track cash drawers, all scoped to their branch with live permission enforcement."
        tags={["React", "Vite", "Tailwind", "Laravel", "PHP", "Sanctum", "Spatie", "MySQL"]}
        buttons={repoButtons}
        note="Backend is private"
      />

      <StatsRow stats={stats} />

      <Section>
        <SectionLabel>Screenshot</SectionLabel>
        <div className="sheet rounded-2xl overflow-hidden" style={{ border: "1px solid var(--line)" }}>
          <img src={imgSolvera} alt="Solvera Retail dashboard" className="w-full h-auto block" />
          <div className="px-5 py-4">
            <p className="font-mono text-xs mb-1" style={{ color: "var(--brass)" }}>
              Shop owner dashboard
            </p>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              Sales summary, trend chart, date range and branch filters.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionLabel>How it works</SectionLabel>
        <RoleCards roles={roles} />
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

export default SolveraDetail;