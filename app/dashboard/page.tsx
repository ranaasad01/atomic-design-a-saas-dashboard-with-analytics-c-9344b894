"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, AlertCircle, ArrowRight, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn, fadeIn } from "@/lib/motion";
import type { KPICard, ChartDataPoint, Transaction } from "@/lib/data";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const kpiCards: (KPICard & { icon: React.ElementType; color: string; bg: string })[] = [
  {
    label: "Total Revenue",
    value: "284,520",
    change: 12.4,
    prefix: "$",
    icon: DollarSign,
    color: "text-emerald-400",
    bg: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    label: "Monthly Recurring Revenue",
    value: "48,390",
    change: 8.1,
    prefix: "$",
    icon: TrendingUp,
    color: "text-indigo-400",
    bg: "from-indigo-500/20 to-indigo-600/5",
  },
  {
    label: "Active Users",
    value: "12,847",
    change: 5.3,
    icon: Users,
    color: "text-cyan-400",
    bg: "from-cyan-500/20 to-cyan-600/5",
  },
  {
    label: "Churn Rate",
    value: "2.4",
    change: -0.6,
    suffix: "%",
    icon: AlertCircle,
    color: "text-rose-400",
    bg: "from-rose-500/20 to-rose-600/5",
  },
];

const revenueData: ChartDataPoint[] = [
  { name: "Jan", value: 28400, secondary: 21000 },
  { name: "Feb", value: 32100, secondary: 24500 },
  { name: "Mar", value: 29800, secondary: 22300 },
  { name: "Apr", value: 38600, secondary: 29000 },
  { name: "May", value: 41200, secondary: 31500 },
  { name: "Jun", value: 39700, secondary: 30200 },
  { name: "Jul", value: 45800, secondary: 34000 },
  { name: "Aug", value: 51300, secondary: 38700 },
  { name: "Sep", value: 48900, secondary: 36200 },
  { name: "Oct", value: 55200, secondary: 41000 },
  { name: "Nov", value: 59800, secondary: 44500 },
  { name: "Dec", value: 63400, secondary: 48390 },
];

const signupsData: ChartDataPoint[] = [
  { name: "Jan", value: 340 },
  { name: "Feb", value: 420 },
  { name: "Mar", value: 380 },
  { name: "Apr", value: 510 },
  { name: "May", value: 590 },
  { name: "Jun", value: 480 },
  { name: "Jul", value: 640 },
  { name: "Aug", value: 720 },
  { name: "Sep", value: 680 },
  { name: "Oct", value: 790 },
  { name: "Nov", value: 850 },
  { name: "Dec", value: 920 },
];

const trafficData = [
  { name: "Organic Search", value: 42, color: "#6366F1" },
  { name: "Direct", value: 24, color: "#8B5CF6" },
  { name: "Referral", value: 18, color: "#22D3EE" },
  { name: "Social", value: 11, color: "#34D399" },
  { name: "Email", value: 5, color: "#F59E0B" },
];

const transactions: Transaction[] = [
  {
    id: "txn_001",
    customer: "Acme Corporation",
    email: "billing@acme.com",
    amount: 1200,
    status: "paid",
    date: "2024-12-18",
    plan: "Enterprise",
  },
  {
    id: "txn_002",
    customer: "Bright Minds LLC",
    email: "admin@brightminds.io",
    amount: 299,
    status: "paid",
    date: "2024-12-17",
    plan: "Pro",
  },
  {
    id: "txn_003",
    customer: "Nova Systems",
    email: "finance@novasys.com",
    amount: 299,
    status: "pending",
    date: "2024-12-17",
    plan: "Pro",
  },
  {
    id: "txn_004",
    customer: "Stellar Ventures",
    email: "ops@stellarv.co",
    amount: 1200,
    status: "paid",
    date: "2024-12-16",
    plan: "Enterprise",
  },
  {
    id: "txn_005",
    customer: "Pixel Studio",
    email: "hello@pixelstudio.design",
    amount: 49,
    status: "failed",
    date: "2024-12-16",
    plan: "Starter",
  },
  {
    id: "txn_006",
    customer: "CloudBase Inc.",
    email: "accounts@cloudbase.io",
    amount: 299,
    status: "paid",
    date: "2024-12-15",
    plan: "Pro",
  },
  {
    id: "txn_007",
    customer: "Meridian Labs",
    email: "billing@meridianlabs.com",
    amount: 1200,
    status: "paid",
    date: "2024-12-15",
    plan: "Enterprise",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: Transaction["status"] }) {
  const map = {
    paid: {
      label: "Paid",
      icon: CheckCircle,
      cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
    },
    pending: {
      label: "Pending",
      icon: Clock,
      cls: "bg-amber-500/15 text-amber-400 border-amber-500/25",
    },
    failed: {
      label: "Failed",
      icon: XCircle,
      cls: "bg-rose-500/15 text-rose-400 border-rose-500/25",
    },
  };
  const { label, icon: Icon, cls } = map[status] ?? map.pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cls}`}
    >
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

function PlanBadge({ plan }: { plan: string }) {
  const map: Record<string, string> = {
    Enterprise: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
    Pro: "bg-purple-500/15 text-purple-300 border-purple-500/25",
    Starter: "bg-slate-500/15 text-slate-400 border-slate-500/25",
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${
        map[plan] ?? map.Starter
      }`}
    >
      {plan}
    </span>
  );
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: { value: number; name: string; color: string }[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1E1E2E] border border-white/10 rounded-xl p-3 shadow-2xl">
      <p className="text-xs text-slate-400 mb-2">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name === "value" || entry.name === "Revenue"
            ? `$${(entry.value ?? 0).toLocaleString()}`
            : entry.name === "secondary" || entry.name === "MRR"
            ? `$${(entry.value ?? 0).toLocaleString()}`
            : (entry.value ?? 0).toLocaleString()}
        </p>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"revenue" | "signups">("revenue");

  const motionProps = (variants: object) =>
    shouldReduceMotion ? {} : { variants, initial: "hidden", animate: "visible" };

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white">
      {/* Page header */}
      <div className="border-b border-white/[0.06] bg-[#0F0F1A]/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <motion.div
            {...(shouldReduceMotion ? {} : { variants: fadeInUp, initial: "hidden", animate: "visible" })}
          >
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
              <Activity className="w-3.5 h-3.5 text-indigo-400" />
              <span>Overview</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Dashboard
            </h1>
            <p className="mt-1 text-slate-400 text-sm">
              Welcome back — here&apos;s what&apos;s happening with Pulse Analytics today.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ── KPI Cards ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        >
          {kpiCards.map((card) => {
            const Icon = card.icon;
            const isPositive = card.change >= 0;
            const isChurn = card.label === "Churn Rate";
            const goodChange = isChurn ? !isPositive : isPositive;
            return (
              <motion.div
                key={card.label}
                variants={shouldReduceMotion ? undefined : scaleIn}
                whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.02 }}
                className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#16162A] p-5 cursor-default group"
              >
                {/* Gradient glow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${card.bg} opacity-60 pointer-events-none`}
                />
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.bg} border border-white/10 flex items-center justify-center`}
                    >
                      <Icon className={`w-5 h-5 ${card.color}`} />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                        goodChange
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-rose-500/15 text-rose-400"
                      }`}
                    >
                      {goodChange ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      {Math.abs(card.change)}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">
                    {card.label}
                  </p>
                  <p className="text-2xl font-bold text-white tracking-tight">
                    {card.prefix ?? ""}
                    {card.value}
                    {card.suffix ?? ""}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">vs last month</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Charts Row ── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Revenue / Signups Chart */}
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="xl:col-span-2 rounded-2xl border border-white/[0.08] bg-[#16162A] p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-semibold text-white">
                  {activeTab === "revenue" ? "Revenue Overview" : "New Signups"}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activeTab === "revenue"
                    ? "Total revenue vs MRR — last 12 months"
                    : "New user signups — last 12 months"}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-[#0F0F1A] rounded-lg p-1 border border-white/[0.06]">
                {(["revenue", "signups"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      activeTab === tab
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                {activeTab === "revenue" ? (
                  <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "#64748B", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#64748B", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: "11px", color: "#94A3B8" }}
                      formatter={(value) => (value === "value" ? "Revenue" : "MRR")}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      name="Revenue"
                      stroke="#6366F1"
                      strokeWidth={2}
                      fill="url(#revGrad)"
                      dot={false}
                      activeDot={{ r: 5, fill: "#6366F1", stroke: "#fff", strokeWidth: 2 }}
                    />
                    <Area
                      type="monotone"
                      dataKey="secondary"
                      name="MRR"
                      stroke="#22D3EE"
                      strokeWidth={2}
                      fill="url(#mrrGrad)"
                      dot={false}
                      activeDot={{ r: 5, fill: "#22D3EE", stroke: "#fff", strokeWidth: 2 }}
                    />
                  </AreaChart>
                ) : (
                  <BarChart data={signupsData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.9} />
                        <stop offset="100%" stopColor="#6366F1" stopOpacity={0.7} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "#64748B", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#64748B", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" name="Signups" fill="url(#barGrad)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Traffic Donut */}
          <motion.div
            variants={shouldReduceMotion ? undefined : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-2xl border border-white/[0.08] bg-[#16162A] p-6"
          >
            <div className="mb-4">
              <h2 className="text-base font-semibold text-white">Traffic Sources</h2>
              <p className="text-xs text-slate-500 mt-0.5">Acquisition breakdown</p>
            </div>

            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={trafficData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={76}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {trafficData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value}%`, "Share"]}
                    contentStyle={{
                      background: "#1E1E2E",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2.5 mt-2">
              {trafficData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-xs text-slate-400">{item.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Transactions Table ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl border border-white/[0.08] bg-[#16162A] overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
            <div>
              <h2 className="text-base font-semibold text-white">Recent Transactions</h2>
              <p className="text-xs text-slate-500 mt-0.5">Latest billing activity across all plans</p>
            </div>
            <Link
              href="/dashboard/revenue"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors group"
            >
              View all
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.04]">
                  {["Customer", "Plan", "Amount", "Status", "Date", ""].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <motion.tbody
                variants={shouldReduceMotion ? undefined : staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {(transactions ?? []).map((tx) => (
                  <motion.tr
                    key={tx.id}
                    variants={shouldReduceMotion ? undefined : fadeInUp}
                    whileHover={shouldReduceMotion ? undefined : { backgroundColor: "rgba(255,255,255,0.02)" }}
                    className="border-b border-white/[0.04] last:border-0 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 border border-white/10 flex items-center justify-center text-xs font-bold text-indigo-300 flex-shrink-0">
                          {(tx.customer ?? "?").charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{tx.customer ?? "—"}</p>
                          <p className="text-xs text-slate-500">{tx.email ?? "—"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <PlanBadge plan={tx.plan ?? "Starter"} />
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-white">
                        ${(tx.amount ?? 0).toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={tx.status} />
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-400">{tx.date ?? "—"}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/[0.06] transition-all">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-white/[0.04]">
            {(transactions ?? []).map((tx) => (
              <div key={tx.id} className="px-4 py-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 border border-white/10 flex items-center justify-center text-xs font-bold text-indigo-300">
                      {(tx.customer ?? "?").charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-white">{tx.customer ?? "—"}</span>
                  </div>
                  <span className="text-sm font-semibold text-white">
                    ${(tx.amount ?? 0).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between pl-9">
                  <span className="text-xs text-slate-500">{tx.email ?? "—"}</span>
                  <div className="flex items-center gap-2">
                    <PlanBadge plan={tx.plan ?? "Starter"} />
                    <StatusBadge status={tx.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Quick Stats Footer Row ── */}
        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "Avg. Revenue per User", value: "$22.10", sub: "ARPU this month" },
            { label: "Trial Conversions", value: "34.8%", sub: "+2.1% vs last month" },
            { label: "Support Tickets", value: "127", sub: "12 open, 115 resolved" },
            { label: "Uptime SLA", value: "99.98%", sub: "Last 30 days" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={shouldReduceMotion ? undefined : fadeInUp}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              className="rounded-xl border border-white/[0.08] bg-[#16162A] px-5 py-4"
            >
              <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
              <p className="text-xl font-bold text-white mt-1">{stat.value}</p>
              <p className="text-xs text-slate-600 mt-0.5">{stat.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}