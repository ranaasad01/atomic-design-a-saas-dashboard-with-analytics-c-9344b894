"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Users, AlertCircle, ArrowUp, ArrowDown, Calendar, Download, RefreshCw, ChevronDown } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mrrHistory = [
  { name: "Jan", mrr: 28400, newMrr: 5200, expansion: 1800, churn: 900, contraction: 400 },
  { name: "Feb", mrr: 31200, newMrr: 4800, expansion: 2100, churn: 1100, contraction: 600 },
  { name: "Mar", mrr: 34700, newMrr: 6100, expansion: 2400, churn: 800, contraction: 300 },
  { name: "Apr", mrr: 37900, newMrr: 5500, expansion: 1900, churn: 1400, contraction: 700 },
  { name: "May", mrr: 41200, newMrr: 6800, expansion: 2700, churn: 1200, contraction: 500 },
  { name: "Jun", mrr: 45600, newMrr: 7200, expansion: 3100, churn: 1500, contraction: 800 },
  { name: "Jul", mrr: 49100, newMrr: 6400, expansion: 2800, churn: 1700, contraction: 600 },
  { name: "Aug", mrr: 52800, newMrr: 7800, expansion: 3400, churn: 1900, contraction: 700 },
  { name: "Sep", mrr: 56300, newMrr: 8100, expansion: 3600, churn: 2100, contraction: 900 },
  { name: "Oct", mrr: 60700, newMrr: 8900, expansion: 4100, churn: 2300, contraction: 800 },
  { name: "Nov", mrr: 64200, newMrr: 7600, expansion: 3800, churn: 2500, contraction: 1100 },
  { name: "Dec", mrr: 68900, newMrr: 9200, expansion: 4500, churn: 2700, contraction: 1200 },
];

const churnByPlan = [
  { name: "Free", value: 8.4, color: "#94A3B8" },
  { name: "Starter", value: 3.2, color: "#22D3EE" },
  { name: "Pro", value: 1.8, color: "#6366F1" },
  { name: "Enterprise", value: 0.6, color: "#8B5CF6" },
];

const revenueByPlan = [
  { name: "Jan", starter: 4200, pro: 12800, enterprise: 11400 },
  { name: "Feb", starter: 4600, pro: 13900, enterprise: 12700 },
  { name: "Mar", starter: 5100, pro: 15200, enterprise: 14400 },
  { name: "Apr", starter: 5400, pro: 16800, enterprise: 15700 },
  { name: "May", starter: 5900, pro: 18200, enterprise: 17100 },
  { name: "Jun", starter: 6300, pro: 20100, enterprise: 19200 },
  { name: "Jul", starter: 6700, pro: 21400, enterprise: 21000 },
  { name: "Aug", starter: 7100, pro: 23200, enterprise: 22500 },
  { name: "Sep", starter: 7600, pro: 24800, enterprise: 23900 },
  { name: "Oct", starter: 8100, pro: 26700, enterprise: 25900 },
  { name: "Nov", starter: 8500, pro: 28100, enterprise: 27600 },
  { name: "Dec", starter: 9200, pro: 30400, enterprise: 29300 },
];

const netRevenueRetention = [
  { name: "Jan", nrr: 108, grr: 94 },
  { name: "Feb", nrr: 110, grr: 93 },
  { name: "Mar", nrr: 112, grr: 95 },
  { name: "Apr", nrr: 109, grr: 92 },
  { name: "May", nrr: 114, grr: 96 },
  { name: "Jun", nrr: 116, grr: 95 },
  { name: "Jul", nrr: 118, grr: 97 },
  { name: "Aug", nrr: 117, grr: 96 },
  { name: "Sep", nrr: 120, grr: 98 },
  { name: "Oct", nrr: 122, grr: 97 },
  { name: "Nov", nrr: 119, grr: 96 },
  { name: "Dec", nrr: 124, grr: 99 },
];

const churnedAccounts = [
  { id: "C001", company: "Bright Solutions", plan: "Pro", mrr: 299, reason: "Price", date: "Dec 28, 2024", tenure: "14 mo" },
  { id: "C002", company: "Nova Digital", plan: "Starter", mrr: 79, reason: "No longer needed", date: "Dec 26, 2024", tenure: "3 mo" },
  { id: "C003", company: "Apex Systems", plan: "Enterprise", mrr: 1499, reason: "Competitor", date: "Dec 22, 2024", tenure: "22 mo" },
  { id: "C004", company: "Crest Media", plan: "Pro", mrr: 299, reason: "Budget cuts", date: "Dec 19, 2024", tenure: "8 mo" },
  { id: "C005", company: "Orbit Labs", plan: "Starter", mrr: 79, reason: "Missing features", date: "Dec 15, 2024", tenure: "5 mo" },
  { id: "C006", company: "Zenith Corp", plan: "Pro", mrr: 299, reason: "Price", date: "Dec 12, 2024", tenure: "11 mo" },
  { id: "C007", company: "Pulse Ventures", plan: "Enterprise", mrr: 999, reason: "Consolidation", date: "Dec 8, 2024", tenure: "18 mo" },
];

const expansionAccounts = [
  { id: "E001", company: "TechFlow Inc", from: "Starter", to: "Pro", mrrDelta: 220, date: "Dec 29, 2024" },
  { id: "E002", company: "Skyline Analytics", from: "Pro", to: "Enterprise", mrrDelta: 1200, date: "Dec 27, 2024" },
  { id: "E003", company: "Momentum SaaS", from: "Starter", to: "Pro", mrrDelta: 220, date: "Dec 24, 2024" },
  { id: "E004", company: "Vertex Cloud", from: "Pro", to: "Enterprise", mrrDelta: 700, date: "Dec 21, 2024" },
  { id: "E005", company: "Cascade AI", from: "Starter", to: "Pro", mrrDelta: 220, date: "Dec 18, 2024" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmt = (n: number) =>
  n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${n}`;

const fmtFull = (n: number) =>
  `$${(n ?? 0).toLocaleString()}`;

const planColor: Record<string, string> = {
  Free: "bg-slate-500/20 text-slate-400",
  Starter: "bg-cyan-500/20 text-cyan-400",
  Pro: "bg-indigo-500/20 text-indigo-400",
  Enterprise: "bg-purple-500/20 text-purple-400",
};

const reasonColor: Record<string, string> = {
  Price: "bg-red-500/20 text-red-400",
  "No longer needed": "bg-slate-500/20 text-slate-400",
  Competitor: "bg-orange-500/20 text-orange-400",
  "Budget cuts": "bg-yellow-500/20 text-yellow-400",
  "Missing features": "bg-blue-500/20 text-blue-400",
  Consolidation: "bg-purple-500/20 text-purple-400",
};

// ─── Sub-components ───────────────────────────────────────────────────────────

interface KPIProps {
  label: string;
  value: string;
  change: number;
  sub?: string;
  icon: React.ReactNode;
  gradient: string;
}

function KPITile({ label, value, change, sub, icon, gradient }: KPIProps) {
  const shouldReduceMotion = useReducedMotion();
  const positive = change >= 0;
  return (
    <motion.div
      variants={scaleIn}
      whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#16162A] p-6 shadow-xl shadow-black/20"
    >
      <div className={`absolute inset-0 opacity-[0.06] ${gradient}`} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-white tracking-tight">{value}</p>
          {sub && <p className="mt-0.5 text-xs text-slate-500">{sub}</p>}
          <div className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${positive ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>
            {positive ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
            {Math.abs(change)}% vs last month
          </div>
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${gradient} opacity-90 shadow-lg`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
}

interface SectionCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

function SectionCard({ title, subtitle, children, action }: SectionCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className="rounded-2xl border border-white/[0.07] bg-[#16162A] shadow-xl shadow-black/20 overflow-hidden"
    >
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
        <div>
          <h2 className="text-base font-semibold text-white">{title}</h2>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className="p-6">{children}</div>
    </motion.div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-[#1E1E2E]/95 backdrop-blur-sm px-4 py-3 shadow-2xl">
      <p className="text-xs font-semibold text-slate-400 mb-2">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-slate-400">{entry.name}:</span>
          <span className="text-white font-semibold">
            {typeof entry.value === "number" && entry.name?.toLowerCase().includes("nrr") || entry.name?.toLowerCase().includes("grr")
              ? `${entry.value}%`
              : fmt(entry.value ?? 0)}
          </span>
        </div>
      ))}
    </div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RevenueMrrArrChurnPage() {
  const shouldReduceMotion = useReducedMotion();
  const [period, setPeriod] = useState<"6m" | "12m">("12m");

  const currentMrr = mrrHistory[mrrHistory.length - 1]?.mrr ?? 0;
  const prevMrr = mrrHistory[mrrHistory.length - 2]?.mrr ?? 0;
  const mrrChange = prevMrr > 0 ? +((((currentMrr - prevMrr) / prevMrr) * 100).toFixed(1)) : 0;
  const arr = currentMrr * 12;
  const currentChurnMrr = mrrHistory[mrrHistory.length - 1]?.churn ?? 0;
  const prevChurnMrr = mrrHistory[mrrHistory.length - 2]?.churn ?? 0;
  const churnChange = prevChurnMrr > 0 ? +((((currentChurnMrr - prevChurnMrr) / prevChurnMrr) * 100).toFixed(1)) : 0;
  const currentExpansion = mrrHistory[mrrHistory.length - 1]?.expansion ?? 0;
  const prevExpansion = mrrHistory[mrrHistory.length - 2]?.expansion ?? 0;
  const expansionChange = prevExpansion > 0 ? +((((currentExpansion - prevExpansion) / prevExpansion) * 100).toFixed(1)) : 0;

  const displayData = period === "6m" ? mrrHistory.slice(-6) : mrrHistory;
  const displayRevByPlan = period === "6m" ? revenueByPlan.slice(-6) : revenueByPlan;
  const displayNrr = period === "6m" ? netRevenueRetention.slice(-6) : netRevenueRetention;

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full bg-purple-600/8 blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Header ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-10"
        >
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Revenue Intelligence</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                MRR, ARR &amp; Churn Breakdown
              </h1>
              <p className="mt-2 text-slate-400 text-sm max-w-xl">
                Track monthly recurring revenue, annualized run-rate, and churn metrics across all plans and cohorts.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* Period toggle */}
              <div className="flex items-center gap-1 rounded-xl bg-white/[0.05] border border-white/[0.08] p-1">
                {(["6m", "12m"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPeriod(p)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      period === p
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {p === "6m" ? "6 Months" : "12 Months"}
                  </button>
                ))}
              </div>
              <motion.button
                whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08] text-slate-400 hover:text-white text-xs font-semibold transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                Export
              </motion.button>
            </div>
          </motion.div>

          {/* Date badge */}
          <motion.div variants={fadeIn} className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>Last updated: December 31, 2024 · 11:59 PM UTC</span>
            <RefreshCw className="w-3 h-3 ml-1 text-indigo-400" />
          </motion.div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8"
        >
          <KPITile
            label="Current MRR"
            value={fmtFull(currentMrr)}
            change={mrrChange}
            sub="Monthly Recurring Revenue"
            icon={<DollarSign className="w-5 h-5 text-white" />}
            gradient="bg-gradient-to-br from-indigo-500 to-indigo-700"
          />
          <KPITile
            label="ARR"
            value={fmtFull(arr)}
            change={mrrChange}
            sub="Annualized Run Rate"
            icon={<TrendingUp className="w-5 h-5 text-white" />}
            gradient="bg-gradient-to-br from-purple-500 to-purple-700"
          />
          <KPITile
            label="Churn MRR"
            value={fmtFull(currentChurnMrr)}
            change={churnChange}
            sub="Lost this month"
            icon={<TrendingDown className="w-5 h-5 text-white" />}
            gradient="bg-gradient-to-br from-red-500 to-rose-700"
          />
          <KPITile
            label="Expansion MRR"
            value={fmtFull(currentExpansion)}
            change={expansionChange}
            sub="Upgrades &amp; upsells"
            icon={<Users className="w-5 h-5 text-white" />}
            gradient="bg-gradient-to-br from-emerald-500 to-teal-700"
          />
        </motion.div>

        {/* ── MRR Growth Chart ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8"
        >
          <SectionCard
            title="MRR Growth Trend"
            subtitle="Total MRR over time with new, expansion, and churn components"
            action={
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" /> Live
              </span>
            }
          >
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={displayData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => fmt(v)} tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="mrr" name="MRR" stroke="#6366F1" strokeWidth={2.5} fill="url(#mrrGrad)" dot={false} activeDot={{ r: 5, fill: "#6366F1" }} />
              </AreaChart>
            </ResponsiveContainer>
          </SectionCard>
        </motion.div>

        {/* ── MRR Movement + Churn by Plan ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
        >
          {/* MRR Movement */}
          <SectionCard
            title="MRR Movement"
            subtitle="New, expansion, churn, and contraction MRR"
          >
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={displayData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => fmt(v)} tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, color: "#94A3B8" }} />
                <Bar dataKey="newMrr" name="New MRR" fill="#6366F1" radius={[3, 3, 0, 0]} />
                <Bar dataKey="expansion" name="Expansion" fill="#22D3EE" radius={[3, 3, 0, 0]} />
                <Bar dataKey="churn" name="Churn" fill="#F43F5E" radius={[3, 3, 0, 0]} />
                <Bar dataKey="contraction" name="Contraction" fill="#F97316" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </SectionCard>

          {/* Churn Rate by Plan */}
          <SectionCard
            title="Churn Rate by Plan"
            subtitle="Monthly churn % across subscription tiers"
          >
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={churnByPlan}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {churnByPlan.map((entry, i) => (
                      <Cell key={`cell-${i}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v: any) => [`${v}%`, "Churn Rate"]}
                    contentStyle={{ background: "#1E1E2E", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }}
                    labelStyle={{ color: "#94A3B8" }}
                    itemStyle={{ color: "#fff" }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-3 min-w-[140px]">
                {churnByPlan.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                      <span className="text-sm text-slate-400">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold text-white">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </motion.div>

        {/* ── Revenue by Plan + NRR ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
        >
          {/* Revenue by Plan */}
          <SectionCard
            title="Revenue by Plan"
            subtitle="MRR contribution from Starter, Pro, and Enterprise"
          >
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={displayRevByPlan} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => fmt(v)} tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, color: "#94A3B8" }} />
                <Bar dataKey="starter" name="Starter" stackId="a" fill="#22D3EE" radius={[0, 0, 0, 0]} />
                <Bar dataKey="pro" name="Pro" stackId="a" fill="#6366F1" radius={[0, 0, 0, 0]} />
                <Bar dataKey="enterprise" name="Enterprise" stackId="a" fill="#8B5CF6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </SectionCard>

          {/* NRR / GRR */}
          <SectionCard
            title="Net &amp; Gross Revenue Retention"
            subtitle="NRR above 100% signals healthy expansion revenue"
          >
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={displayNrr} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[85, 130]} tickFormatter={(v) => `${v}%`} tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#1E1E2E", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }}
                  labelStyle={{ color: "#94A3B8" }}
                  itemStyle={{ color: "#fff" }}
                  formatter={(v: any) => [`${v}%`]}
                />
                <Legend wrapperStyle={{ fontSize: 11, color: "#94A3B8" }} />
                <Line type="monotone" dataKey="nrr" name="NRR" stroke="#6366F1" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="grr" name="GRR" stroke="#22D3EE" strokeWidth={2} strokeDasharray="5 3" dot={false} activeDot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </SectionCard>
        </motion.div>

        {/* ── Churned Accounts Table ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8"
        >
          <SectionCard
            title="Recent Churned Accounts"
            subtitle="Customers who cancelled their subscription this month"
            action={
              <div className="flex items-center gap-1.5 text-xs text-red-400 font-semibold bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-lg">
                <AlertCircle className="w-3.5 h-3.5" />
                {churnedAccounts.length} this month
              </div>
            }
          >
            <div className="overflow-x-auto -mx-2">
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    {["Company", "Plan", "MRR Lost", "Churn Reason", "Tenure", "Date"].map((h) => (
                      <th key={h} className="text-left text-xs font-semibold uppercase tracking-wider text-slate-500 pb-3 px-2 first:pl-0">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {churnedAccounts.map((row, i) => (
                    <motion.tr
                      key={row.id}
                      variants={fadeInUp}
                      custom={i}
                      className="border-b border-white/[0.04] hover:bg-white/[0.03] transition-colors group"
                    >
                      <td className="py-3.5 px-2 pl-0">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-red-500/30 to-rose-600/30 flex items-center justify-center text-xs font-bold text-red-300">
                            {(row.company ?? "?").charAt(0)}
                          </div>
                          <span className="font-medium text-white">{row.company ?? "—"}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-2">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${planColor[row.plan] ?? "bg-slate-500/20 text-slate-400"}`}>
                          {row.plan ?? "—"}
                        </span>
                      </td>
                      <td className="py-3.5 px-2 font-semibold text-red-400">
                        -{fmtFull(row.mrr ?? 0)}/mo
                      </td>
                      <td className="py-3.5 px-2">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${reasonColor[row.reason] ?? "bg-slate-500/20 text-slate-400"}`}>
                          {row.reason ?? "—"}
                        </span>
                      </td>
                      <td className="py-3.5 px-2 text-slate-400">{row.tenure ?? "—"}</td>
                      <td className="py-3.5 px-2 text-slate-500 text-xs">{row.date ?? "—"}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </motion.div>

        {/* ── Expansion Accounts ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-10"
        >
          <SectionCard
            title="Expansion Revenue — Recent Upgrades"
            subtitle="Accounts that upgraded their plan this month"
            action={
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
                <TrendingUp className="w-3.5 h-3.5" />
                +{fmtFull(expansionAccounts.reduce((s, r) => s + (r.mrrDelta ?? 0), 0))} MRR
              </div>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {expansionAccounts.map((item, i) => (
                <motion.div
                  key={item.id}
                  variants={scaleIn}
                  custom={i}
                  whileHover={shouldReduceMotion ? {} : { y: -3, scale: 1.02 }}
                  className="rounded-xl border border-white/[0.07] bg-[#1E1E2E] p-4 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500/30 to-teal-600/30 flex items-center justify-center text-xs font-bold text-emerald-300">
                      {(item.company ?? "?").charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white leading-tight">{item.company ?? "—"}</p>
                      <p className="text-xs text-slate-500">{item.date ?? "—"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${planColor[item.from] ?? "bg-slate-500/20 text-slate-400"}`}>
                      {item.from ?? "—"}
                    </span>
                    <ArrowUp className="w-3 h-3 text-emerald-400 rotate-45" />
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${planColor[item.to] ?? "bg-slate-500/20 text-slate-400"}`}>
                      {item.to ?? "—"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">MRR Delta</span>
                    <span className="text-sm font-bold text-emerald-400">+{fmtFull(item.mrrDelta ?? 0)}/mo</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </SectionCard>
        </motion.div>

        {/* ── Summary Insight Banner ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-indigo-600/10 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-white">Revenue Health Summary</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Your NRR of <span className="text-indigo-300 font-semibold">124%</span> indicates strong expansion revenue offsetting churn.
              ARR grew <span className="text-emerald-400 font-semibold">+{mrrChange}%</span> month-over-month to{" "}
              <span className="text-white font-semibold">{fmtFull(arr)}</span>. Enterprise churn remains low at{" "}
              <span className="text-purple-300 font-semibold">0.6%</span> — focus retention efforts on Free and Starter tiers.
            </p>
          </div>
          <motion.button
            whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex-shrink-0 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors shadow-lg shadow-indigo-500/25"
          >
            View Full Report
          </motion.button>
        </motion.div>

      </div>
    </div>
  );
}