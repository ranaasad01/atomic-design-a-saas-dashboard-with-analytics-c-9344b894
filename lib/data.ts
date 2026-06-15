// ─── Brand Constants ──────────────────────────────────────────────────────────
export const APP_NAME = "Pulse Analytics";
export const APP_TAGLINE = "Real-time intelligence for modern SaaS teams.";

export const BRAND_COLORS = {
  indigo: "#6366F1",
  purple: "#8B5CF6",
  cyan: "#22D3EE",
  dark: "#1E1E2E",
  surface: "#16162A",
  light: "#F8FAFC",
} as const;

// ─── Navigation ───────────────────────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const navLinks: NavLink[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Analytics", href: "/dashboard/analytics" },
  { label: "Users", href: "/dashboard/users" },
  { label: "Revenue", href: "/dashboard/revenue" },
  { label: "Settings", href: "/dashboard/settings" },
];

export const footerLinks: { section: string; links: NavLink[] }[] = [
  {
    section: "Product",
    links: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Analytics", href: "/dashboard/analytics" },
      { label: "Revenue", href: "/dashboard/revenue" },
      { label: "Users", href: "/dashboard/users" },
    ],
  },
  {
    section: "Account",
    links: [
      { label: "Settings", href: "/dashboard/settings" },
      { label: "Sign In", href: "/sign-in" },
    ],
  },
  {
    section: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

// ─── Shared Types ─────────────────────────────────────────────────────────────
export interface KPICard {
  label: string;
  value: string;
  change: number; // percentage, positive = up
  prefix?: string;
  suffix?: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  secondary?: number;
}

export interface Transaction {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: "paid" | "pending" | "failed";
  date: string;
  plan: string;
}

export interface UserRow {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "Pro" | "Enterprise";
  status: "active" | "churned" | "trial";
  joined: string;
  mrr: number;
}