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
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts";
import { TrendingUp, TrendingDown, Users, Activity, DollarSign, ArrowUpRight, ArrowDownRight, Filter, Download, RefreshCw, Calendar, ChevronDown, Eye, Zap, Target, BarChart as BarChartIcon } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const DAILY_DATA = [
  { name: "Jun 1", activeUsers: 1240, revenue: 4200, signups: 38, sessions: 3100, churn: 2 },
  { name: "Jun 2", activeUsers: 1380, revenue: 4800, signups: 45, sessions: 3450, churn: 1 },
  { name: "Jun 3", activeUsers: 1290, revenue: 4500, signups: 41, sessions: 3220, churn: 3 },
  { name: "Jun 4", activeUsers: 1520, revenue: 5200, signups: 52, sessions: 3800, churn: 0 },
  { name: "Jun 5", activeUsers: 1610, revenue: 5600, signups: 58, sessions: 4020, churn: 2 },
  { name: "Jun 6", activeUsers: 1480, revenue: 5100, signups: 49, sessions: 3700, churn: 1 },
  { name: "Jun 7", activeUsers: 1350, revenue: 4700, signups: 43, sessions: 3380, churn: 4 },
  { name: "Jun 8", activeUsers: 1720, revenue: 6100, signups: 67, sessions: 4300, churn: 1 },
  { name: "Jun 9", activeUsers: 1890, revenue: 6800, signups: 74, sessions: 4720, churn: 2 },
  { name: "Jun 10", activeUsers: 1760, revenue: 6300, signups: 69, sessions: 4400, churn: 3 },
  { name: "Jun 11", activeUsers: 2010, revenue: 7200, signups: 82, sessions: 5025, churn: 1 },
  { name: "Jun 12", activeUsers: 2180, revenue: 7800, signups: 91, sessions: 5450, churn: 2 },
  { name: "Jun 13", activeUsers: 2050, revenue: 7400, signups: 85, sessions: 5125, churn: 0 },
  { name: "Jun 14", activeUsers: 1940, revenue: 6900, signups: 78, sessions: 4850, churn: 3 },
];

const WEEKLY_DATA = [
  { name: "Week 1", activeUsers: 8400, revenue: 28200, signups: 210, sessions: 21000, churn: 8 },
  { name: "Week 2", activeUsers: 9100, revenue: 31500, signups: 248, sessions: 22750, churn: 11 },
  { name: "Week 3", activeUsers: 10200, revenue: 36800, signups: 295, sessions: 25500, churn: 9 },
  { name: "Week 4", activeUsers: 11800, revenue: 42100, signups: 341, sessions: 29500, churn: 14 },
  { name: "Week 5", activeUsers: 12400, revenue: 45600, signups: 378, sessions: 31000, churn: 10 },
  { name: "Week 6", activeUsers: 13100, revenue: 48900, signups: 412, sessions: 32750, churn: 12 },
  { name: "Week 7", activeUsers: 14200, revenue: 52300, signups: 455, sessions: 35500, churn: 8 },
  { name: "Week 8", activeUsers: 15600, revenue: 57800, signups: 498, sessions: 39000, churn: 15 },
];

const MONTHLY_DATA = [
  { name: "Jan", activeUsers: 28000, revenue: 98000, signups: 820, sessions: 70000, churn: 42 },
  { name: "Feb", activeUsers: 31000, revenue: 112000, signups: 940, sessions: 77500, churn: 38 },
  { name: "Mar", activeUsers: 35500, revenue: 128000, signups: 1080, sessions: 88750, churn: 51 },
  { name: "Apr", activeUsers: 39000, revenue: 142000, signups: 1220, sessions: 97500, churn: 44 },
  { name: "May", activeUsers: 44200, revenue: 161000, signups: 1410, sessions: 110500, churn: 58 },
  { name: "Jun", activeUsers: 51000, revenue: 186000, signups: 1640, sessions: 127500, churn: 62 },
];

const TRAFFIC_SOURCES = [
  { name: "Organic Search", value: 38, color: "#6366F1" },
  { name: "Direct", value: 24, color: "#8B5CF6" },
  { name: "Referral", value: 18, color: "#22D3EE" },
  { name: "Social Media", value: 12, color: "#F59E0B" },
  { name: "Email", value: 8, color: "#10B981" },
];

const FUNNEL_DATA = [
  { stage: "Visitors", count: 48200, pct: 100 },
  { stage: "Sign-ups", count: 9640, pct: 20 },
  { stage: "Activated", count: 5784, pct: 12 },
  { stage: "Converted", count: 2892, pct: 6 },
  { stage: "Retained", count: 2025, pct: 4.2 },
];

const TOP_PAGES = [
  { page: "/dashboard", views: 18420, bounce: "24%", avgTime: "4m 12s" },
  { page: "/dashboard/analytics", views: 12380, bounce: "18%", avgTime: "6m 45s" },
  { page: "/dashboard/revenue", views: 9210, bounce: "21%", avgTime: "5m 30s" },
  { page: "/dashboard/users", views: 7840, bounce: "29%", avgTime: "3m 55s" },
  { page: "/sign-in", views: 6120, bounce: "42%", avgTime: "1m 20s" },
  { page: "/dashboard/settings", views: 4380, bounce: "33%", avgTime: "2m 48s" },
];

type Granularity = "daily" | "weekly" | "monthly";
type MetricKey = "activeUsers" | "revenue" | "signups" | "sessions";

const METRIC_OPTIONS: { key: MetricKey; label: string; color: string; icon: React.ReactNode; prefix?: string }[] = [
  { key: "activeUsers", label: "Active Users", color: "#6366F1", icon: <Users className="w-4 h-4" /> },
  { key: "revenue", label: "Revenue", color: "#22D3EE", icon: <DollarSign className="w-4 h-4" />, prefix: "$" },
  { key: "signups", label: "Sign-ups", color: "#8B5CF6", icon: <TrendingUp className="w-4 h-4" /> },
  { key: "sessions", label: "Sessions", color: "#F59E0B", icon: <Activity className="w-4 h-4" /> },
];

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label, prefix = "" }: {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
  prefix?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1E1E2E]/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-2xl min-w-[140px]">
      <p className="text-xs text-slate-400 mb-2 font-medium">{label ?? ""}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: entry.color }} />
          <span className="text-slate-300 capitalize">{entry.name}:</span>
          <span className="text-white font-semibold ml-auto pl-3">
            {prefix}{(entry.value ?? 0).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── KPI Stat Card ────────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  change,
  icon,
  prefix = "",
  suffix = "",
  color,
}: {
  label: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  prefix?: string;
  suffix?: string;
  color: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const isUp = change >= 0;
  return (
    <motion.div
      variants={scaleIn}
      whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.02 }}
      className="relative bg-[#16162A]/80 border border-white/[0.07] rounded-2xl p-5 overflow-hidden group cursor-default"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(ellipse at top left, ${color}18 0%, transparent 70%)` }}
      />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</span>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: `${color}22`, color }}
          >
            {icon}
          </div>
        </div>
        <div className="text-2xl font-bold text-white tracking-tight">
          {prefix}{value}{suffix}
        </div>
        <div className={`flex items-center gap-1 mt-1.5 text-xs font-medium ${isUp ? "text-emerald-400" : "text-rose-400"}`}>
          {isUp ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
          {Math.abs(change)}% vs last period
        </div>
      </div>
    </motion.div>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const shouldReduceMotion = useReducedMotion();
  const [granularity, setGranularity] = useState<Granularity>("daily");
  const [primaryMetric, setPrimaryMetric] = useState<MetricKey>("activeUsers");
  const [compareMetric, setCompareMetric] = useState<MetricKey>("signups");

  const chartData = useMemo(() => {
    if (granularity === "weekly") return WEEKLY_DATA;
    if (granularity === "monthly") return MONTHLY_DATA;
    return DAILY_DATA;
  }, [granularity]);

  const primaryMeta = METRIC_OPTIONS.find((m) => m.key === primaryMetric) ?? METRIC_OPTIONS[0];
  const compareMeta = METRIC_OPTIONS.find((m) => m.key === compareMetric) ?? METRIC_OPTIONS[2];

  const kpiCards = [
    { label: "Active Users", value: "51,240", change: 14.2, icon: <Users className="w-4 h-4" />, color: "#6366F1" },
    { label: "Monthly Revenue", value: "$186,000", change: 15.5, icon: <DollarSign className="w-4 h-4" />, color: "#22D3EE" },
    { label: "New Sign-ups", value: "1,640", change: 16.3, icon: <TrendingUp className="w-4 h-4" />, color: "#8B5CF6" },
    { label: "Avg. Session Time", value: "4m 38s", change: -2.1, icon: <Activity className="w-4 h-4" />, color: "#F59E0B" },
    { label: "Conversion Rate", value: "6.0%", change: 0.8, icon: <Target className="w-4 h-4" />, color: "#10B981" },
    { label: "Churn Rate", value: "1.2%", change: -0.3, icon: <Zap className="w-4 h-4" />, color: "#F43F5E" },
  ];

  return (
    <main className="min-h-screen bg-[#0F0F1A] text-white">
      {/* Background glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-cyan-600/6 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── Page Header ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Analytics{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Deep-Dive
              </span>
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Comprehensive performance metrics across users, revenue, and engagement.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <motion.button
              whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-300 text-sm hover:bg-white/[0.09] transition-colors"
            >
              <Calendar className="w-4 h-4" />
              Jun 1 – Jun 14, 2025
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </motion.button>
            <motion.button
              whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-300 text-sm hover:bg-white/[0.09] transition-colors"
            >
              <Download className="w-4 h-4" />
              Export
            </motion.button>
            <motion.button
              whileHover={shouldReduceMotion ? {} : { scale: 1.04, rotate: 180 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-sm hover:bg-indigo-600/30 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </motion.button>
          </div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {kpiCards.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </motion.div>

        {/* ── Filter Controls ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col sm:flex-row gap-4 items-start sm:items-center bg-[#16162A]/60 border border-white/[0.07] rounded-2xl p-4"
        >
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Filter className="w-4 h-4" />
            <span className="font-medium text-slate-300">Filters</span>
          </div>

          {/* Granularity Toggle */}
          <div className="flex items-center gap-1 bg-[#0F0F1A]/80 border border-white/[0.06] rounded-xl p-1">
            {(["daily", "weekly", "monthly"] as Granularity[]).map((g) => (
              <motion.button
                key={g}
                whileTap={{ scale: 0.95 }}
                onClick={() => setGranularity(g)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${
                  granularity === g
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {g}
              </motion.button>
            ))}
          </div>

          {/* Primary Metric Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Primary</span>
            <div className="flex items-center gap-1 bg-[#0F0F1A]/80 border border-white/[0.06] rounded-xl p-1">
              {METRIC_OPTIONS.map((m) => (
                <motion.button
                  key={m.key}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setPrimaryMetric(m.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    primaryMetric === m.key
                      ? "text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                  style={primaryMetric === m.key ? { background: `${m.color}33`, color: m.color } : {}}
                >
                  {m.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Compare Metric Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 uppercase tracking-wider">Compare</span>
            <div className="flex items-center gap-1 bg-[#0F0F1A]/80 border border-white/[0.06] rounded-xl p-1">
              {METRIC_OPTIONS.map((m) => (
                <motion.button
                  key={m.key}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCompareMetric(m.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    compareMetric === m.key
                      ? "text-white shadow-lg"
                      : "text-slate-400 hover:text-white"
                  }`}
                  style={compareMetric === m.key ? { background: `${m.color}33`, color: m.color } : {}}
                >
                  {m.label}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Active Users Area Chart ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-[#16162A]/80 border border-white/[0.07] rounded-2xl p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Active Users Over Time</h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Daily active users with session volume overlay
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-0.5 rounded bg-indigo-400 inline-block" />
                Active Users
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-0.5 rounded bg-cyan-400 inline-block" />
                Sessions
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradSessions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: "#64748b", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#64748b", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={48}
                tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="activeUsers"
                name="Active Users"
                stroke="#6366F1"
                strokeWidth={2.5}
                fill="url(#gradUsers)"
                dot={false}
                activeDot={{ r: 5, fill: "#6366F1", strokeWidth: 0 }}
              />
              <Area
                type="monotone"
                dataKey="sessions"
                name="Sessions"
                stroke="#22D3EE"
                strokeWidth={2}
                fill="url(#gradSessions)"
                dot={false}
                activeDot={{ r: 4, fill: "#22D3EE", strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* ── Side-by-Side Comparison: Revenue vs Signups ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Revenue Trend */}
          <motion.div
            variants={shouldReduceMotion ? {} : scaleIn}
            className="bg-[#16162A]/80 border border-white/[0.07] rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-semibold text-white">Revenue Trend</h2>
                <p className="text-xs text-slate-500 mt-0.5">MRR growth over selected period</p>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400 text-sm font-medium bg-emerald-400/10 px-2.5 py-1 rounded-lg">
                <ArrowUpRight className="w-3.5 h-3.5" />
                +15.5%
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={44}
                  tickFormatter={(v: number) => `$${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
                />
                <Tooltip content={<CustomTooltip prefix="$" />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#22D3EE"
                  strokeWidth={2.5}
                  fill="url(#gradRevenue)"
                  dot={false}
                  activeDot={{ r: 5, fill: "#22D3EE", strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Signups Trend */}
          <motion.div
            variants={shouldReduceMotion ? {} : scaleIn}
            className="bg-[#16162A]/80 border border-white/[0.07] rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-semibold text-white">New Sign-ups</h2>
                <p className="text-xs text-slate-500 mt-0.5">User acquisition over selected period</p>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400 text-sm font-medium bg-emerald-400/10 px-2.5 py-1 rounded-lg">
                <ArrowUpRight className="w-3.5 h-3.5" />
                +16.3%
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={36}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="signups"
                  name="Sign-ups"
                  fill="#8B5CF6"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>

        {/* ── Dynamic Metric Comparison Chart ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-[#16162A]/80 border border-white/[0.07] rounded-2xl p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {primaryMeta.label}{" "}
                <span className="text-slate-500 font-normal">vs</span>{" "}
                {compareMeta.label}
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Side-by-side metric comparison — adjust filters above to explore
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-0.5 rounded inline-block" style={{ background: primaryMeta.color }} />
                {primaryMeta.label}
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-0.5 rounded inline-block" style={{ background: compareMeta.color }} />
                {compareMeta.label}
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                yAxisId="left"
                tick={{ fill: "#64748b", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={48}
                tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fill: "#64748b", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={48}
                tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey={primaryMetric}
                name={primaryMeta.label}
                stroke={primaryMeta.color}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey={compareMetric}
                name={compareMeta.label}
                stroke={compareMeta.color}
                strokeWidth={2}
                strokeDasharray="5 3"
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* ── Traffic Sources + Conversion Funnel ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Traffic Sources */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="bg-[#16162A]/80 border border-white/[0.07] rounded-2xl p-6"
          >
            <SectionHeader title="Traffic Sources" subtitle="Where your visitors are coming from" />
            <div className="space-y-3">
              {TRAFFIC_SOURCES.map((src, i) => (
                <motion.div
                  key={src.name}
                  initial={shouldReduceMotion ? {} : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4, ease: "easeOut" }}
                  className="flex items-center gap-3"
                >
                  <span className="text-sm text-slate-300 w-32 flex-shrink-0">{src.name}</span>
                  <div className="flex-1 h-2 bg-white/[0.05] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${src.value}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ background: src.color }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-white w-10 text-right">{src.value}%</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Conversion Funnel */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="bg-[#16162A]/80 border border-white/[0.07] rounded-2xl p-6"
          >
            <SectionHeader title="Conversion Funnel" subtitle="User journey from visit to retention" />
            <div className="space-y-2.5">
              {FUNNEL_DATA.map((stage, i) => (
                <motion.div
                  key={stage.stage}
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
                  className="relative"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-slate-300">{stage.stage}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-500">{(stage.count ?? 0).toLocaleString()}</span>
                      <span className="text-sm font-semibold text-white w-12 text-right">{stage.pct}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-white/[0.05] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stage.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 + i * 0.08, duration: 0.7, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ── Top Pages Table ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-[#16162A]/80 border border-white/[0.07] rounded-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between p-6 border-b border-white/[0.06]">
            <div>
              <h2 className="text-lg font-semibold text-white">Top Pages</h2>
              <p className="text-sm text-slate-500 mt-0.5">Most visited pages in the selected period</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Eye className="w-3.5 h-3.5" />
              Page Views
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/[0.04]">
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3">Page</th>
                  <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3">Views</th>
                  <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3">Bounce Rate</th>
                  <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3">Avg. Time</th>
                </tr>
              </thead>
              <tbody>
                {TOP_PAGES.map((row, i) => (
                  <motion.tr
                    key={row.page}
                    initial={shouldReduceMotion ? {} : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-md bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                          <BarChartIcon className="w-3 h-3 text-indigo-400" />
                        </div>
                        <span className="text-sm text-slate-300 font-mono group-hover:text-white transition-colors">
                          {row.page}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-semibold text-white">
                        {(row.views ?? 0).toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`text-sm font-medium ${
                        parseFloat(row.bounce ?? "0") > 35 ? "text-rose-400" : "text-emerald-400"
                      }`}>
                        {row.bounce}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm text-slate-400">{row.avgTime}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* ── Churn vs Signups Bar Chart ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-[#16162A]/80 border border-white/[0.07] rounded-2xl p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Signups vs Churn</h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Net user growth — acquisition minus churn events
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-3 rounded-sm inline-block bg-purple-500" />
                Sign-ups
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-3 rounded-sm inline-block bg-rose-500" />
                Churn
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} width={36} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={0} stroke="#ffffff15" />
              <Bar dataKey="signups" name="Sign-ups" fill="#8B5CF6" radius={[4, 4, 0, 0]} maxBarSize={28} />
              <Bar dataKey="churn" name="Churn" fill="#F43F5E" radius={[4, 4, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

      </div>
    </main>
  );
}