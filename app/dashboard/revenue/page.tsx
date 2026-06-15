"use client";

import { useState } from "react";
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
import { DollarSign, TrendingUp, TrendingDown, Users, ArrowUpRight, ArrowDownRight, CreditCard, RefreshCw, Calendar, Download, ChevronDown } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const kpiCards = [
  {
    label: "Monthly Recurring Revenue",
    value: 54820,
    change: 12.4,
    prefix: "$",
    suffix: "",
    icon: DollarSign,
    color: "indigo",
    description: "vs last month",
  },
  {
    label: "Annual Recurring Revenue",
    value: 657840,
    change: 18.7,
    prefix: "$",
    suffix: "",
    icon: TrendingUp,
    color: "purple",
    description: "projected ARR",
  },
  {
    label: "Average Revenue Per User",
    value: 148,
    change: 5.2,
    prefix: "$",
    suffix: "/mo",
    icon: CreditCard,
    color: "cyan",
    description: "per active account",
  },
  {
    label: "Churn Rate",
    value: 2.4,
    change: -0.6,
    prefix: "",
    suffix: "%",
    icon: RefreshCw,
    color: "rose",
    description: "monthly churn",
    invertChange: true,
  },
  {
    label: "New MRR",
    value: 8340,
    change: 22.1,
    prefix: "$",
    suffix: "",
    icon: ArrowUpRight,
    color: "emerald",
    description: "from new customers",
  },
  {
    label: "Expansion MRR",
    value: 3210,
    change: 9.8,
    prefix: "$",
    suffix: "",
    icon: Users,
    color: "amber",
    description: "from upgrades",
  },
];

const monthlyRevenue = [
  { name: "Jan", mrr: 38200, newMrr: 5100, expansion: 1800, churn: 1200 },
  { name: "Feb", mrr: 40500, newMrr: 5600, expansion: 2100, churn: 1400 },
  { name: "Mar", mrr: 42100, newMrr: 6200, expansion: 2400, churn: 1100 },
  { name: "Apr", mrr: 43800, newMrr: 5900, expansion: 2200, churn: 1300 },
  { name: "May", mrr: 46200, newMrr: 7100, expansion: 2800, churn: 900 },
  { name: "Jun", mrr: 47900, newMrr: 6800, expansion: 2600, churn: 1500 },
  { name: "Jul", mrr: 49400, newMrr: 7400, expansion: 3000, churn: 1100 },
  { name: "Aug", mrr: 51200, newMrr: 7900, expansion: 3100, churn: 1200 },
  { name: "Sep", mrr: 52600, newMrr: 8100, expansion: 3200, churn: 1000 },
  { name: "Oct", mrr: 53400, newMrr: 8000, expansion: 3100, churn: 1300 },
  { name: "Nov", mrr: 54100, newMrr: 8200, expansion: 3150, churn: 1050 },
  { name: "Dec", mrr: 54820, newMrr: 8340, expansion: 3210, churn: 980 },
];

const churnBreakdown = [
  { name: "Voluntary Cancel", value: 42, color: "#F43F5E" },
  { name: "Payment Failed", value: 28, color: "#FB923C" },
  { name: "Downgrade", value: 18, color: "#FBBF24" },
  { name: "Trial Expired", value: 12, color: "#A78BFA" },
];

const revenueByPlan = [
  { name: "Jan", free: 0, pro: 18400, enterprise: 19800 },
  { name: "Feb", free: 0, pro: 19200, enterprise: 21300 },
  { name: "Mar", free: 0, pro: 20100, enterprise: 22000 },
  { name: "Apr", free: 0, pro: 21000, enterprise: 22800 },
  { name: "May", free: 0, pro: 22400, enterprise: 23800 },
  { name: "Jun", free: 0, pro: 23100, enterprise: 24800 },
  { name: "Jul", free: 0, pro: 23900, enterprise: 25500 },
  { name: "Aug", free: 0, pro: 24800, enterprise: 26400 },
  { name: "Sep", free: 0, pro: 25400, enterprise: 27200 },
  { name: "Oct", free: 0, pro: 25800, enterprise: 27600 },
  { name: "Nov", free: 0, pro: 26100, enterprise: 28000 },
  { name: "Dec", free: 0, pro: 26500, enterprise: 28320 },
];

const topCustomers = [
  { id: "1", name: "Acme Corporation", plan: "Enterprise", mrr: 4200, status: "active", growth: 8.2 },
  { id: "2", name: "Globex Systems", plan: "Enterprise", mrr: 3800, status: "active", growth: 5.1 },
  { id: "3", name: "Initech Solutions", plan: "Enterprise", mrr: 3500, status: "active", growth: 12.4 },
  { id: "4", name: "Umbrella Tech", plan: "Enterprise", mrr: 3200, status: "active", growth: -2.1 },
  { id: "5", name: "Stark Industries", plan: "Enterprise", mrr: 2900, status: "active", growth: 19.8 },
  { id: "6", name: "Wayne Enterprises", plan: "Pro", mrr: 1200, status: "active", growth: 6.3 },
  { id: "7", name: "Pied Piper Inc", plan: "Pro", mrr: 980, status: "active", growth: 33.1 },
  { id: "8", name: "Hooli Corp", plan: "Pro", mrr: 840, status: "active", growth: -5.4 },
];

// ─── Color helpers ────────────────────────────────────────────────────────────

const colorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  indigo: {
    bg: "bg-indigo-500/10",
    text: "text-indigo-400",
    border: "border-indigo-500/20",
    glow: "shadow-indigo-500/20",
  },
  purple: {
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    border: "border-purple-500/20",
    glow: "shadow-purple-500/20",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
    border: "border-cyan-500/20",
    glow: "shadow-cyan-500/20",
  },
  rose: {
    bg: "bg-rose-500/10",
    text: "text-rose-400",
    border: "border-rose-500/20",
    glow: "shadow-rose-500/20",
  },
  emerald: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    border: "border-emerald-500/20",
    glow: "shadow-emerald-500/20",
  },
  amber: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    border: "border-amber-500/20",
    glow: "shadow-amber-500/20",
  },
};

function formatCurrency(val: number): string {
  if (val >= 1_000_000) return `$${(val / 1_000_000).toFixed(2)}M`;
  if (val >= 1_000) return `$${(val / 1_000).toFixed(1)}k`;
  return `$${val.toFixed(0)}`;
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1E1E2E] border border-white/10 rounded-xl p-3 shadow-xl text-xs">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {(payload ?? []).map((entry: any, i: number) => (
        <div key={i} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color ?? entry.fill }} />
          <span className="text-slate-300">{entry.name}:</span>
          <span className="text-white font-semibold">
            {typeof entry.value === "number" && entry.name !== "Churn Rate"
              ? entry.value >= 1000
                ? formatCurrency(entry.value)
                : `${entry.value}`
              : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function DonutTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="bg-[#1E1E2E] border border-white/10 rounded-xl p-3 shadow-xl text-xs">
      <p className="text-white font-semibold">{item?.name ?? ""}</p>
      <p className="text-slate-400 mt-1">{item?.value ?? 0}% of churned users</p>
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function RevenuePage() {
  const shouldReduceMotion = useReducedMotion();
  const [period, setPeriod] = useState<"3m" | "6m" | "12m">("12m");

  const periodSlice = period === "3m" ? 3 : period === "6m" ? 6 : 12;
  const slicedRevenue = monthlyRevenue.slice(-periodSlice);
  const slicedPlanRevenue = revenueByPlan.slice(-periodSlice);

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-600/6 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* ── Page Header ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10"
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Revenue
            </h1>
            <p className="mt-1 text-slate-400 text-sm">
              MRR, ARR, churn, and plan-level breakdown — all in one place.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Period selector */}
            <div className="flex items-center gap-1 bg-white/[0.05] border border-white/[0.08] rounded-xl p-1">
              {(["3m", "6m", "12m"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    period === p
                      ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: shouldReduceMotion ? 1 : 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08] text-slate-300 hover:text-white text-sm transition-all"
            >
              <Download className="w-4 h-4" />
              Export
            </motion.button>
          </div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          {kpiCards.map((card) => {
            const colors = colorMap[card.color] ?? colorMap.indigo;
            const Icon = card.icon;
            const isPositive = card.invertChange ? card.change < 0 : card.change > 0;
            const displayChange = Math.abs(card.change ?? 0);
            return (
              <motion.div
                key={card.label}
                variants={shouldReduceMotion ? {} : scaleIn}
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.02, y: shouldReduceMotion ? 0 : -2 }}
                className={`relative bg-[#16162A] border border-white/[0.07] rounded-2xl p-5 overflow-hidden shadow-lg ${colors.glow}`}
              >
                {/* Subtle top gradient line */}
                <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-30 ${colors.text}`} />
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${
                      isPositive
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-rose-500/10 text-rose-400"
                    }`}
                  >
                    {isPositive ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {displayChange.toFixed(1)}%
                  </div>
                </div>
                <p className="text-slate-400 text-xs font-medium mb-1">{card.label}</p>
                <p className="text-2xl font-bold text-white tracking-tight">
                  {card.prefix ?? ""}
                  {card.suffix === "%" || card.suffix === "/mo"
                    ? (card.value ?? 0).toFixed(1)
                    : (card.value ?? 0) >= 1000
                    ? ((card.value ?? 0) / 1000).toFixed(1) + "k"
                    : (card.value ?? 0).toLocaleString()}
                  {card.suffix ?? ""}
                </p>
                <p className="text-slate-500 text-xs mt-1">{card.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── MRR Growth Chart ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-[#16162A] border border-white/[0.07] rounded-2xl p-6 mb-6 shadow-lg"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">MRR Growth</h2>
              <p className="text-slate-400 text-sm mt-0.5">Monthly recurring revenue trend over time</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-indigo-400 rounded-full inline-block" />
                MRR
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-emerald-400 rounded-full inline-block" />
                New MRR
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-purple-400 rounded-full inline-block" />
                Expansion
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={slicedRevenue} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="newMrrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34D399" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#34D399" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expansionGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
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
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="mrr"
                name="MRR"
                stroke="#6366F1"
                strokeWidth={2.5}
                fill="url(#mrrGrad)"
                dot={false}
                activeDot={{ r: 5, fill: "#6366F1", strokeWidth: 0 }}
              />
              <Area
                type="monotone"
                dataKey="newMrr"
                name="New MRR"
                stroke="#34D399"
                strokeWidth={2}
                fill="url(#newMrrGrad)"
                dot={false}
                activeDot={{ r: 4, fill: "#34D399", strokeWidth: 0 }}
              />
              <Area
                type="monotone"
                dataKey="expansion"
                name="Expansion"
                stroke="#A78BFA"
                strokeWidth={2}
                fill="url(#expansionGrad)"
                dot={false}
                activeDot={{ r: 4, fill: "#A78BFA", strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* ── Revenue by Plan + Churn Donut ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-6">
          {/* Revenue by Plan Bar Chart */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-3 bg-[#16162A] border border-white/[0.07] rounded-2xl p-6 shadow-lg"
          >
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white">Revenue by Plan</h2>
              <p className="text-slate-400 text-sm mt-0.5">Pro vs Enterprise MRR split</p>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={slicedPlanRevenue} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barGap={4}>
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
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="pro" name="Pro" fill="#6366F1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="enterprise" name="Enterprise" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-5 mt-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" />
                Pro Plan
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-purple-500 inline-block" />
                Enterprise Plan
              </span>
            </div>
          </motion.div>

          {/* Churn Donut */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-2 bg-[#16162A] border border-white/[0.07] rounded-2xl p-6 shadow-lg"
          >
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-white">Churn Breakdown</h2>
              <p className="text-slate-400 text-sm mt-0.5">Reasons for cancellation</p>
            </div>
            <div className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={churnBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {churnBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<DonutTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              {/* Legend */}
              <div className="w-full space-y-2 mt-2">
                {churnBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ background: item.color }}
                      />
                      <span className="text-slate-400">{item.name}</span>
                    </div>
                    <span className="text-white font-semibold">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Churn MRR Bar Chart ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-[#16162A] border border-white/[0.07] rounded-2xl p-6 mb-6 shadow-lg"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">MRR Movement</h2>
              <p className="text-slate-400 text-sm mt-0.5">New MRR vs Churn MRR each month</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={slicedRevenue} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barGap={6}>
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
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="newMrr" name="New MRR" fill="#34D399" radius={[4, 4, 0, 0]} />
              <Bar dataKey="churn" name="Churned MRR" fill="#F43F5E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-5 mt-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-emerald-400 inline-block" />
              New MRR
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-rose-500 inline-block" />
              Churned MRR
            </span>
          </div>
        </motion.div>

        {/* ── Top Customers Table ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-[#16162A] border border-white/[0.07] rounded-2xl overflow-hidden shadow-lg"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-6 border-b border-white/[0.06]">
            <div>
              <h2 className="text-lg font-semibold text-white">Top Customers by MRR</h2>
              <p className="text-slate-400 text-sm mt-0.5">Highest-value accounts this month</p>
            </div>
            <motion.button
              whileHover={{ scale: shouldReduceMotion ? 1 : 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/[0.08] text-slate-300 hover:text-white text-sm transition-all self-start sm:self-auto"
            >
              <Calendar className="w-4 h-4" />
              This Month
              <ChevronDown className="w-3.5 h-3.5" />
            </motion.button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.05]">
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3">
                    Customer
                  </th>
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-4 py-3">
                    Plan
                  </th>
                  <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wider px-4 py-3">
                    MRR
                  </th>
                  <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3">
                    MoM Growth
                  </th>
                </tr>
              </thead>
              <tbody>
                {(topCustomers ?? []).map((customer, idx) => {
                  const isGrowing = (customer.growth ?? 0) >= 0;
                  return (
                    <motion.tr
                      key={customer.id}
                      initial={shouldReduceMotion ? {} : { opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05, duration: 0.35, ease: "easeOut" }}
                      whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
                      className="border-b border-white/[0.04] last:border-0 cursor-pointer transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/30 to-purple-500/30 border border-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-300 flex-shrink-0">
                            {(customer.name ?? "?").charAt(0)}
                          </div>
                          <span className="text-white font-medium">{customer.name ?? "—"}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            customer.plan === "Enterprise"
                              ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                              : "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                          }`}
                        >
                          {customer.plan ?? "—"}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className="text-white font-semibold">
                          ${(customer.mrr ?? 0).toLocaleString()}
                        </span>
                        <span className="text-slate-500 text-xs">/mo</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div
                          className={`inline-flex items-center gap-1 text-xs font-semibold ${
                            isGrowing ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {isGrowing ? (
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          ) : (
                            <ArrowDownRight className="w-3.5 h-3.5" />
                          )}
                          {Math.abs(customer.growth ?? 0).toFixed(1)}%
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table footer */}
          <div className="px-6 py-4 border-t border-white/[0.05] flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Showing {topCustomers.length} of {topCustomers.length} accounts
            </p>
            <motion.button
              whileHover={{ scale: shouldReduceMotion ? 1 : 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              View all customers →
            </motion.button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}