"use client";

import { useState, useMemo } from "react";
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
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, Eye, Filter, Download, Calendar, ChevronDown, ArrowUp, ArrowDown, BarChart as BarChartIcon, Sparkles, RefreshCw } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MONTHLY_REVENUE = [
  { name: "Jan", revenue: 28400, expenses: 12000, profit: 16400 },
  { name: "Feb", revenue: 32100, expenses: 13200, profit: 18900 },
  { name: "Mar", revenue: 29800, expenses: 11800, profit: 18000 },
  { name: "Apr", revenue: 38500, expenses: 14500, profit: 24000 },
  { name: "May", revenue: 42300, expenses: 15100, profit: 27200 },
  { name: "Jun", revenue: 39700, expenses: 14800, profit: 24900 },
  { name: "Jul", revenue: 47200, expenses: 16200, profit: 31000 },
  { name: "Aug", revenue: 51800, expenses: 17400, profit: 34400 },
  { name: "Sep", revenue: 49300, expenses: 16900, profit: 32400 },
  { name: "Oct", revenue: 55600, expenses: 18200, profit: 37400 },
  { name: "Nov", revenue: 61200, expenses: 19800, profit: 41400 },
  { name: "Dec", revenue: 68400, expenses: 21200, profit: 47200 },
];

const WEEKLY_USERS = [
  { name: "Mon", newUsers: 142, activeUsers: 1820, churned: 12 },
  { name: "Tue", newUsers: 168, activeUsers: 1940, churned: 8 },
  { name: "Wed", newUsers: 195, activeUsers: 2100, churned: 15 },
  { name: "Thu", newUsers: 183, activeUsers: 2050, churned: 10 },
  { name: "Fri", newUsers: 221, activeUsers: 2280, churned: 7 },
  { name: "Sat", newUsers: 97, activeUsers: 1650, churned: 5 },
  { name: "Sun", newUsers: 74, activeUsers: 1420, churned: 4 },
];

const PLAN_DISTRIBUTION = [
  { name: "Enterprise", value: 18, color: "#6366F1" },
  { name: "Pro", value: 42, color: "#8B5CF6" },
  { name: "Starter", value: 28, color: "#22D3EE" },
  { name: "Free", value: 12, color: "#334155" },
];

const CONVERSION_FUNNEL = [
  { name: "Visitors", value: 24800 },
  { name: "Sign-ups", value: 6200 },
  { name: "Activated", value: 3100 },
  { name: "Paid", value: 1240 },
  { name: "Retained", value: 980 },
];

const CHANNEL_PERFORMANCE = [
  { name: "Organic", sessions: 8420, conversions: 312, revenue: 18600 },
  { name: "Paid Search", sessions: 5180, conversions: 248, revenue: 14800 },
  { name: "Social", sessions: 3940, conversions: 142, revenue: 8500 },
  { name: "Referral", sessions: 2760, conversions: 198, revenue: 11800 },
  { name: "Email", sessions: 4320, conversions: 286, revenue: 17100 },
  { name: "Direct", sessions: 6100, conversions: 224, revenue: 13400 },
];

const COHORT_DATA = [
  { cohort: "Jan '24", m0: 100, m1: 72, m2: 61, m3: 54, m4: 49, m5: 45 },
  { cohort: "Feb '24", m0: 100, m1: 75, m2: 64, m3: 57, m4: 52, m5: 48 },
  { cohort: "Mar '24", m0: 100, m1: 68, m2: 58, m3: 51, m4: 46, m5: null },
  { cohort: "Apr '24", m0: 100, m1: 78, m2: 67, m3: 60, m4: null, m5: null },
  { cohort: "May '24", m0: 100, m1: 81, m2: 70, m3: null, m4: null, m5: null },
  { cohort: "Jun '24", m0: 100, m1: 74, m2: null, m3: null, m4: null, m5: null },
];

const KPI_CARDS = [
  {
    label: "Total Revenue",
    value: "$543,200",
    change: 18.4,
    icon: DollarSign,
    color: "indigo",
    sub: "vs last period",
  },
  {
    label: "Active Users",
    value: "12,840",
    change: 9.2,
    icon: Users,
    color: "purple",
    sub: "vs last period",
  },
  {
    label: "Avg Session",
    value: "4m 32s",
    change: -3.1,
    icon: Activity,
    color: "cyan",
    sub: "vs last period",
  },
  {
    label: "Page Views",
    value: "2.14M",
    change: 24.7,
    icon: Eye,
    color: "violet",
    sub: "vs last period",
  },
];

const DATE_RANGES = ["Last 7 days", "Last 30 days", "Last 90 days", "Last 12 months", "All time"];
const METRICS = ["Revenue", "Users", "Sessions", "Conversions"];

// ─── Color helpers ────────────────────────────────────────────────────────────

const colorMap: Record<string, string> = {
  indigo: "#6366F1",
  purple: "#8B5CF6",
  cyan: "#22D3EE",
  violet: "#7C3AED",
};

const bgMap: Record<string, string> = {
  indigo: "bg-indigo-500/10 border-indigo-500/20",
  purple: "bg-purple-500/10 border-purple-500/20",
  cyan: "bg-cyan-500/10 border-cyan-500/20",
  violet: "bg-violet-500/10 border-violet-500/20",
};

const textMap: Record<string, string> = {
  indigo: "text-indigo-400",
  purple: "text-purple-400",
  cyan: "text-cyan-400",
  violet: "text-violet-400",
};

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}) => {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1E1E2E] border border-white/10 rounded-xl p-3 shadow-2xl shadow-black/40 min-w-[140px]">
      <p className="text-xs text-slate-400 mb-2 font-medium">{label ?? ""}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center justify-between gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{ background: entry.color }}
            />
            <span className="text-slate-300">{entry.name}</span>
          </span>
          <span className="font-semibold text-white">
            {typeof entry.value === "number"
              ? entry.value >= 1000
                ? `${(entry.value / 1000).toFixed(1)}k`
                : entry.value.toLocaleString()
              : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

// ─── Cohort Cell ─────────────────────────────────────────────────────────────

function cohortColor(val: number | null): string {
  if (val === null) return "bg-white/[0.03] text-slate-600";
  if (val >= 80) return "bg-indigo-500/40 text-indigo-200";
  if (val >= 65) return "bg-indigo-500/25 text-indigo-300";
  if (val >= 50) return "bg-purple-500/20 text-purple-300";
  if (val >= 35) return "bg-purple-500/10 text-purple-400";
  return "bg-white/[0.04] text-slate-400";
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function AnalyticsDeepDivePage() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedRange, setSelectedRange] = useState("Last 12 months");
  const [selectedMetric, setSelectedMetric] = useState("Revenue");
  const [rangeOpen, setRangeOpen] = useState(false);
  const [metricOpen, setMetricOpen] = useState(false);
  const [activeChart, setActiveChart] = useState<"area" | "bar" | "line">("area");

  const chartData = useMemo(() => {
    if (selectedMetric === "Revenue") return MONTHLY_REVENUE;
    return MONTHLY_REVENUE.map((d) => ({ ...d, revenue: d.revenue * 0.02, profit: d.profit * 0.02 }));
  }, [selectedMetric]);

  return (
    <main className="min-h-screen bg-[#0F0F1A] text-white">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-indigo-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[400px] bg-purple-600/6 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

        {/* ── Header ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <BarChartIcon className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                Deep Dive
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Analytics &amp; Filters
            </h1>
            <p className="mt-1.5 text-slate-400 text-sm">
              Granular breakdowns, cohort analysis, and channel attribution — all in one view.
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Date range picker */}
            <div className="relative">
              <button
                onClick={() => { setRangeOpen((v) => !v); setMetricOpen(false); }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-sm text-slate-300 hover:bg-white/[0.08] transition-all"
              >
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {selectedRange}
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>
              {rangeOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-0 top-full mt-1.5 w-44 bg-[#1E1E2E] border border-white/10 rounded-xl shadow-2xl shadow-black/40 z-30 overflow-hidden"
                >
                  {DATE_RANGES.map((r) => (
                    <button
                      key={r}
                      onClick={() => { setSelectedRange(r); setRangeOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        selectedRange === r
                          ? "bg-indigo-500/20 text-indigo-300"
                          : "text-slate-300 hover:bg-white/[0.05]"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Metric picker */}
            <div className="relative">
              <button
                onClick={() => { setMetricOpen((v) => !v); setRangeOpen(false); }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-sm text-slate-300 hover:bg-white/[0.08] transition-all"
              >
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                {selectedMetric}
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>
              {metricOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute right-0 top-full mt-1.5 w-40 bg-[#1E1E2E] border border-white/10 rounded-xl shadow-2xl shadow-black/40 z-30 overflow-hidden"
                >
                  {METRICS.map((m) => (
                    <button
                      key={m}
                      onClick={() => { setSelectedMetric(m); setMetricOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        selectedMetric === m
                          ? "bg-indigo-500/20 text-indigo-300"
                          : "text-slate-300 hover:bg-white/[0.05]"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            <motion.button
              whileHover={{ scale: shouldReduceMotion ? 1 : 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-sm text-indigo-300 hover:bg-indigo-500/20 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </motion.button>

            <motion.button
              whileHover={{ scale: shouldReduceMotion ? 1 : 1.04, rotate: shouldReduceMotion ? 0 : 180 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {KPI_CARDS.map((card) => {
            const Icon = card.icon;
            const isUp = card.change >= 0;
            return (
              <motion.div
                key={card.label}
                variants={shouldReduceMotion ? {} : scaleIn}
                whileHover={{ y: shouldReduceMotion ? 0 : -3, scale: shouldReduceMotion ? 1 : 1.01 }}
                className="relative rounded-2xl bg-[#16162A] border border-white/[0.07] p-5 overflow-hidden group cursor-default"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/[0.02] to-transparent" />
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${bgMap[card.color] ?? "bg-white/5 border-white/10"}`}>
                    <Icon className={`w-4 h-4 ${textMap[card.color] ?? "text-slate-400"}`} />
                  </div>
                  <span
                    className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
                      isUp
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {isUp ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                    {Math.abs(card.change)}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-white tracking-tight">{card.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{card.label}</p>
                <p className="text-[10px] text-slate-600 mt-1">{card.sub}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Main Revenue Chart ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-[#16162A] border border-white/[0.07] p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Revenue Overview</h2>
              <p className="text-xs text-slate-500 mt-0.5">Monthly revenue, expenses &amp; profit — {selectedRange}</p>
            </div>
            <div className="flex items-center gap-1 bg-white/[0.04] rounded-lg p-1 border border-white/[0.06]">
              {(["area", "bar", "line"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveChart(type)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all ${
                    activeChart === type
                      ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            {activeChart === "area" ? (
              <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: "12px", color: "#94A3B8" }} />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366F1" strokeWidth={2} fill="url(#gradRevenue)" dot={false} />
                <Area type="monotone" dataKey="profit" name="Profit" stroke="#22D3EE" strokeWidth={2} fill="url(#gradProfit)" dot={false} />
              </AreaChart>
            ) : activeChart === "bar" ? (
              <BarChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: "12px", color: "#94A3B8" }} />
                <Bar dataKey="revenue" name="Revenue" fill="#6366F1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="profit" name="Profit" fill="#22D3EE" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: "12px", color: "#94A3B8" }} />
                <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#6366F1" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#8B5CF6" strokeWidth={2} dot={false} strokeDasharray="4 2" />
                <Line type="monotone" dataKey="profit" name="Profit" stroke="#22D3EE" strokeWidth={2} dot={false} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </motion.div>

        {/* ── Row: Weekly Users + Plan Distribution ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Users */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-2 rounded-2xl bg-[#16162A] border border-white/[0.07] p-6"
          >
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-white">Weekly User Activity</h2>
              <p className="text-xs text-slate-500 mt-0.5">New signups, active users &amp; churn by day</p>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={WEEKLY_USERS} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: "12px", color: "#94A3B8" }} />
                <Bar dataKey="newUsers" name="New Users" fill="#6366F1" radius={[3, 3, 0, 0]} />
                <Bar dataKey="activeUsers" name="Active" fill="#8B5CF6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="churned" name="Churned" fill="#EF4444" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Plan Distribution */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-2xl bg-[#16162A] border border-white/[0.07] p-6"
          >
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-white">Plan Distribution</h2>
              <p className="text-xs text-slate-500 mt-0.5">Revenue share by plan tier</p>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={PLAN_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={72}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {PLAN_DISTRIBUTION.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "#1E1E2E",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "#fff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-3 space-y-2">
              {PLAN_DISTRIBUTION.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                    <span className="text-slate-400">{item.name}</span>
                  </div>
                  <span className="font-semibold text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Conversion Funnel ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-[#16162A] border border-white/[0.07] p-6"
        >
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-white">Conversion Funnel</h2>
            <p className="text-xs text-slate-500 mt-0.5">Visitor-to-retained customer journey — {selectedRange}</p>
          </div>
          <div className="space-y-3">
            {CONVERSION_FUNNEL.map((step, i) => {
              const pct = Math.round(((step.value ?? 0) / (CONVERSION_FUNNEL[0]?.value ?? 1)) * 100);
              const colors = ["#6366F1", "#7C3AED", "#8B5CF6", "#22D3EE", "#06B6D4"];
              const color = colors[i] ?? "#6366F1";
              return (
                <div key={step.name} className="flex items-center gap-4">
                  <div className="w-24 text-xs text-slate-400 text-right shrink-0">{step.name}</div>
                  <div className="flex-1 h-8 bg-white/[0.04] rounded-lg overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-lg flex items-center justify-end pr-3"
                      style={{ background: `${color}33`, borderRight: `2px solid ${color}` }}
                    />
                    <span className="absolute inset-0 flex items-center pl-3 text-xs font-semibold text-white">
                      {(step.value ?? 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="w-12 text-xs font-semibold text-right shrink-0" style={{ color }}>
                    {pct}%
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ── Channel Performance Table ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-[#16162A] border border-white/[0.07] p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Channel Performance</h2>
              <p className="text-xs text-slate-500 mt-0.5">Sessions, conversions &amp; revenue by acquisition channel</p>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-xs text-indigo-400 font-medium">AI insights available</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {["Channel", "Sessions", "Conversions", "Conv. Rate", "Revenue", "Rev/Session"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3 pr-4 last:pr-0">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {CHANNEL_PERFORMANCE.map((row, i) => {
                  const convRate = (((row.conversions ?? 0) / (row.sessions ?? 1)) * 100).toFixed(1);
                  const revPerSession = ((row.revenue ?? 0) / (row.sessions ?? 1)).toFixed(2);
                  const isTop = i === 0;
                  return (
                    <motion.tr
                      key={row.name}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.4 }}
                      className="group hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-indigo-500" style={{ opacity: 1 - i * 0.12 }} />
                          <span className="font-medium text-white">{row.name}</span>
                          {isTop && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold">
                              Top
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 text-slate-300">{(row.sessions ?? 0).toLocaleString()}</td>
                      <td className="py-3.5 pr-4 text-slate-300">{(row.conversions ?? 0).toLocaleString()}</td>
                      <td className="py-3.5 pr-4">
                        <span className={`font-semibold ${parseFloat(convRate) >= 5 ? "text-emerald-400" : "text-slate-300"}`}>
                          {convRate}%
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-white">
                        ${(row.revenue ?? 0).toLocaleString()}
                      </td>
                      <td className="py-3.5 text-slate-400">${revPerSession}</td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* ── Cohort Retention ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl bg-[#16162A] border border-white/[0.07] p-6"
        >
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-white">Cohort Retention Analysis</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Percentage of users retained month-over-month by signup cohort
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  <th className="text-left text-slate-500 font-semibold uppercase tracking-wider pb-3 pr-4 w-24">
                    Cohort
                  </th>
                  {["Month 0", "Month 1", "Month 2", "Month 3", "Month 4", "Month 5"].map((m) => (
                    <th key={m} className="text-center text-slate-500 font-semibold uppercase tracking-wider pb-3 px-2 min-w-[72px]">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {COHORT_DATA.map((row) => (
                  <tr key={row.cohort} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-2.5 pr-4 font-medium text-slate-300">{row.cohort}</td>
                    {([row.m0, row.m1, row.m2, row.m3, row.m4, row.m5] as (number | null)[]).map((val, ci) => (
                      <td key={ci} className="py-2.5 px-2 text-center">
                        <span
                          className={`inline-block w-14 py-1.5 rounded-lg text-xs font-semibold ${cohortColor(val)}`}
                        >
                          {val !== null ? `${val}%` : "—"}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center gap-3 flex-wrap">
            <span className="text-xs text-slate-500">Retention scale:</span>
            {[
              { label: "≥80%", cls: "bg-indigo-500/40 text-indigo-200" },
              { label: "65–79%", cls: "bg-indigo-500/25 text-indigo-300" },
              { label: "50–64%", cls: "bg-purple-500/20 text-purple-300" },
              { label: "35–49%", cls: "bg-purple-500/10 text-purple-400" },
              { label: "<35%", cls: "bg-white/[0.04] text-slate-400" },
            ].map((s) => (
              <span key={s.label} className={`text-xs px-2 py-0.5 rounded-md font-medium ${s.cls}`}>
                {s.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── Insight Cards ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            {
              icon: TrendingUp,
              color: "emerald",
              title: "Revenue Acceleration",
              body: "December revenue of $68.4k represents a 140% increase year-over-year. Paid Search and Email channels are driving the highest ROI at $2.84 and $3.96 per session respectively.",
            },
            {
              icon: Users,
              color: "indigo",
              title: "Retention Improving",
              body: "May and June cohorts show the strongest Month 1 retention at 81% and 74%. Enterprise plan users retain at 2.3× the rate of Free tier users over a 6-month window.",
            },
            {
              icon: TrendingDown,
              color: "amber",
              title: "Funnel Opportunity",
              body: "Only 20% of activated users convert to paid. Improving the activation-to-paid step by 5 percentage points would add ~$12k in monthly recurring revenue at current traffic levels.",
            },
          ].map((card) => {
            const Icon = card.icon;
            const iconColors: Record<string, string> = {
              emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
              indigo: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
              amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
            };
            return (
              <motion.div
                key={card.title}
                variants={shouldReduceMotion ? {} : fadeInUp}
                whileHover={{ y: shouldReduceMotion ? 0 : -3 }}
                className="rounded-2xl bg-[#16162A] border border-white/[0.07] p-5"
              >
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center mb-3 ${iconColors[card.color] ?? "text-slate-400 bg-white/5 border-white/10"}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{card.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{card.body}</p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </main>
  );
}