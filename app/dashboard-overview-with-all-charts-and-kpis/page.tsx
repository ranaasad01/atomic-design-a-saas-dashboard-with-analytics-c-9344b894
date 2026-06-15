"use client";

import { useState } from "react";
import Link from "next/link";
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
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, ArrowUpRight, ArrowDownRight, Eye, ShoppingCart, Zap, Clock, CheckCircle, AlertCircle, Circle, MoreHorizontal, Download, RefreshCw, Calendar, Filter } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { APP_NAME, BRAND_COLORS } from "@/lib/data";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const kpiCards = [
  {
    label: "Monthly Recurring Revenue",
    value: "$52,840",
    rawValue: 52840,
    change: 12.4,
    prefix: "$",
    icon: DollarSign,
    color: "indigo",
    gradient: "from-indigo-500/20 to-indigo-600/5",
    border: "border-indigo-500/20",
    iconBg: "bg-indigo-500/15",
    iconColor: "text-indigo-400",
  },
  {
    label: "Active Users",
    value: "8,291",
    rawValue: 8291,
    change: 7.2,
    suffix: "",
    icon: Users,
    color: "purple",
    gradient: "from-purple-500/20 to-purple-600/5",
    border: "border-purple-500/20",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
  },
  {
    label: "Avg. Session Duration",
    value: "4m 38s",
    rawValue: 278,
    change: -2.1,
    icon: Clock,
    color: "cyan",
    gradient: "from-cyan-500/20 to-cyan-600/5",
    border: "border-cyan-500/20",
    iconBg: "bg-cyan-500/15",
    iconColor: "text-cyan-400",
  },
  {
    label: "Conversion Rate",
    value: "3.84%",
    rawValue: 3.84,
    change: 0.6,
    icon: Zap,
    color: "emerald",
    gradient: "from-emerald-500/20 to-emerald-600/5",
    border: "border-emerald-500/20",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
  },
  {
    label: "Churn Rate",
    value: "1.2%",
    rawValue: 1.2,
    change: -0.3,
    icon: TrendingDown,
    color: "rose",
    gradient: "from-rose-500/20 to-rose-600/5",
    border: "border-rose-500/20",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
  },
  {
    label: "Page Views",
    value: "1.04M",
    rawValue: 1040000,
    change: 18.9,
    icon: Eye,
    color: "amber",
    gradient: "from-amber-500/20 to-amber-600/5",
    border: "border-amber-500/20",
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-400",
  },
];

const revenueData = [
  { name: "Jan", mrr: 38200, arr: 458400, newBiz: 5400 },
  { name: "Feb", mrr: 40100, arr: 481200, newBiz: 6200 },
  { name: "Mar", mrr: 41800, arr: 501600, newBiz: 5900 },
  { name: "Apr", mrr: 43500, arr: 522000, newBiz: 7100 },
  { name: "May", mrr: 45200, arr: 542400, newBiz: 6800 },
  { name: "Jun", mrr: 47600, arr: 571200, newBiz: 8300 },
  { name: "Jul", mrr: 49100, arr: 589200, newBiz: 7600 },
  { name: "Aug", mrr: 50400, arr: 604800, newBiz: 8900 },
  { name: "Sep", mrr: 51200, arr: 614400, newBiz: 7200 },
  { name: "Oct", mrr: 51900, arr: 622800, newBiz: 9100 },
  { name: "Nov", mrr: 52400, arr: 628800, newBiz: 8400 },
  { name: "Dec", mrr: 52840, arr: 634080, newBiz: 9600 },
];

const userGrowthData = [
  { name: "Jan", active: 5200, churned: 180, trial: 620 },
  { name: "Feb", active: 5580, churned: 210, trial: 740 },
  { name: "Mar", active: 5940, churned: 190, trial: 810 },
  { name: "Apr", active: 6310, churned: 230, trial: 890 },
  { name: "May", active: 6720, churned: 200, trial: 960 },
  { name: "Jun", active: 7100, churned: 260, trial: 1040 },
  { name: "Jul", active: 7430, churned: 220, trial: 1120 },
  { name: "Aug", active: 7760, churned: 240, trial: 1200 },
  { name: "Sep", active: 7980, churned: 210, trial: 1150 },
  { name: "Oct", active: 8120, churned: 190, trial: 1080 },
  { name: "Nov", active: 8210, churned: 180, trial: 1020 },
  { name: "Dec", active: 8291, churned: 160, trial: 980 },
];

const planDistribution = [
  { name: "Enterprise", value: 18, color: "#6366F1" },
  { name: "Pro", value: 42, color: "#8B5CF6" },
  { name: "Starter", value: 28, color: "#22D3EE" },
  { name: "Free", value: 12, color: "#334155" },
];

const weeklyActivityData = [
  { name: "Mon", sessions: 1240, signups: 48 },
  { name: "Tue", sessions: 1580, signups: 62 },
  { name: "Wed", sessions: 1820, signups: 74 },
  { name: "Thu", sessions: 1650, signups: 58 },
  { name: "Fri", sessions: 1420, signups: 51 },
  { name: "Sat", sessions: 890, signups: 32 },
  { name: "Sun", sessions: 760, signups: 28 },
];

const transactions = [
  { id: "TXN-8821", customer: "Acme Corporation", email: "billing@acme.com", amount: 2400, status: "paid", date: "Dec 28, 2024", plan: "Enterprise" },
  { id: "TXN-8820", customer: "Bright Futures LLC", email: "admin@brightfutures.io", amount: 149, status: "paid", date: "Dec 28, 2024", plan: "Pro" },
  { id: "TXN-8819", customer: "Nova Systems", email: "finance@novasys.com", amount: 4800, status: "pending", date: "Dec 27, 2024", plan: "Enterprise" },
  { id: "TXN-8818", customer: "Pixel Studio", email: "hello@pixelstudio.co", amount: 49, status: "paid", date: "Dec 27, 2024", plan: "Starter" },
  { id: "TXN-8817", customer: "DataFlow Inc.", email: "ops@dataflow.ai", amount: 149, status: "failed", date: "Dec 26, 2024", plan: "Pro" },
  { id: "TXN-8816", customer: "CloudBase Tech", email: "accounts@cloudbase.dev", amount: 2400, status: "paid", date: "Dec 26, 2024", plan: "Enterprise" },
  { id: "TXN-8815", customer: "Spark Analytics", email: "billing@sparkanalytics.com", amount: 149, status: "paid", date: "Dec 25, 2024", plan: "Pro" },
];

const topPages = [
  { path: "/dashboard", views: 48200, bounce: "24%", duration: "5m 12s" },
  { path: "/analytics/revenue", views: 31400, bounce: "31%", duration: "4m 48s" },
  { path: "/onboarding/setup", views: 22100, bounce: "18%", duration: "7m 03s" },
  { path: "/settings/billing", views: 18700, bounce: "42%", duration: "3m 21s" },
  { path: "/reports/export", views: 14300, bounce: "38%", duration: "2m 55s" },
];

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

const CustomTooltip = ({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
  formatter?: (val: number) => string;
}) => {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1E1E2E] border border-white/10 rounded-xl px-4 py-3 shadow-2xl shadow-black/40">
      <p className="text-xs text-slate-400 mb-2 font-medium">{label ?? ""}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-slate-300 capitalize">{entry.name}:</span>
          <span className="text-white font-semibold ml-auto pl-4">
            {formatter ? formatter(entry.value ?? 0) : (entry.value ?? 0).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

// ─── Status Badge ─────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, { label: string; cls: string; icon: React.ReactNode }> = {
    paid: {
      label: "Paid",
      cls: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      icon: <CheckCircle className="w-3 h-3" />,
    },
    pending: {
      label: "Pending",
      cls: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      icon: <Circle className="w-3 h-3" />,
    },
    failed: {
      label: "Failed",
      cls: "bg-rose-500/10 text-rose-400 border-rose-500/20",
      icon: <AlertCircle className="w-3 h-3" />,
    },
  };
  const config = map[status] ?? map["pending"];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${config.cls}`}
    >
      {config.icon}
      {config.label}
    </span>
  );
};

// ─── Section Header ───────────────────────────────────────────────────────────

const SectionHeader = ({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) => (
  <div className="flex items-start justify-between gap-4 mb-6">
    <div>
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
    </div>
    {action && <div className="flex-shrink-0">{action}</div>}
  </div>
);

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DashboardOverviewPage() {
  const shouldReduceMotion = useReducedMotion();
  const [activeRange, setActiveRange] = useState<"7d" | "30d" | "90d" | "1y">("1y");

  const motionProps = (variants: object) =>
    shouldReduceMotion
      ? {}
      : { variants, initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-60px" } };

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white">
      {/* ── Page Header ── */}
      <div className="border-b border-white/[0.06] bg-[#0F0F1A]/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <motion.div
            {...motionProps(fadeInUp)}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Dashboard Overview
              </h1>
              <p className="text-slate-400 mt-1 text-sm">
                Welcome back — here's what's happening with{" "}
                <span className="text-indigo-400 font-medium">{APP_NAME}</span> today.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-slate-400">
                <Calendar className="w-4 h-4" />
                <span>Dec 28, 2024</span>
              </div>
              <motion.button
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.04 }}
                whileTap={{ scale: shouldReduceMotion ? 1 : 0.96 }}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors shadow-lg shadow-indigo-500/20"
              >
                <Download className="w-4 h-4" />
                Export
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">

        {/* ── KPI Cards ── */}
        <motion.section
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {kpiCards.map((card) => {
              const Icon = card.icon;
              const isPositive = card.change >= 0;
              return (
                <motion.div
                  key={card.label}
                  variants={shouldReduceMotion ? {} : scaleIn}
                  whileHover={shouldReduceMotion ? {} : { y: -3, scale: 1.01 }}
                  className={`relative overflow-hidden rounded-2xl border ${card.border} bg-gradient-to-br ${card.gradient} backdrop-blur-sm p-5 cursor-default`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                        {card.label}
                      </p>
                      <p className="text-2xl font-bold text-white mt-2 tracking-tight">
                        {card.value}
                      </p>
                    </div>
                    <div className={`w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${card.iconColor}`} />
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-3">
                    {isPositive ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5 text-rose-400" />
                    )}
                    <span
                      className={`text-xs font-semibold ${
                        isPositive ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {isPositive ? "+" : ""}
                      {card.change}%
                    </span>
                    <span className="text-xs text-slate-500">vs last month</span>
                  </div>
                  {/* Decorative glow */}
                  <div
                    className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full opacity-10 blur-2xl"
                    style={{ backgroundColor: BRAND_COLORS.indigo }}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ── Revenue Chart ── */}
        <motion.section {...motionProps(fadeInUp)}>
          <div className="rounded-2xl border border-white/[0.07] bg-[#0F0F1A] p-6">
            <SectionHeader
              title="Revenue Overview"
              subtitle="Monthly Recurring Revenue & New Business"
              action={
                <div className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] rounded-lg p-1">
                  {(["7d", "30d", "90d", "1y"] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setActiveRange(r)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                        activeRange === r
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              }
            />
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="newBizGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#64748B", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748B", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  content={
                    <CustomTooltip
                      formatter={(v) => `$${(v ?? 0).toLocaleString()}`}
                    />
                  }
                />
                <Legend
                  wrapperStyle={{ paddingTop: "16px", fontSize: "12px", color: "#94A3B8" }}
                />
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
                  dataKey="newBiz"
                  name="New Business"
                  stroke="#22D3EE"
                  strokeWidth={2}
                  fill="url(#newBizGrad)"
                  dot={false}
                  activeDot={{ r: 5, fill: "#22D3EE", strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* ── User Growth + Plan Distribution ── */}
        <motion.section
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* User Growth */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="lg:col-span-2 rounded-2xl border border-white/[0.07] bg-[#0F0F1A] p-6"
          >
            <SectionHeader
              title="User Growth"
              subtitle="Active, trial, and churned users over time"
            />
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={userGrowthData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#64748B", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748B", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ paddingTop: "16px", fontSize: "12px", color: "#94A3B8" }}
                />
                <Bar dataKey="active" name="Active" fill="#6366F1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="trial" name="Trial" fill="#22D3EE" radius={[4, 4, 0, 0]} />
                <Bar dataKey="churned" name="Churned" fill="#F43F5E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Plan Distribution */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="rounded-2xl border border-white/[0.07] bg-[#0F0F1A] p-6"
          >
            <SectionHeader title="Plan Mix" subtitle="Revenue by subscription tier" />
            <div className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={planDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {planDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={
                      <CustomTooltip formatter={(v) => `${v ?? 0}%`} />
                    }
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="w-full space-y-2 mt-2">
                {planDistribution.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-slate-400">{item.name}</span>
                    </div>
                    <span className="text-white font-semibold">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* ── Weekly Activity ── */}
        <motion.section {...motionProps(fadeInUp)}>
          <div className="rounded-2xl border border-white/[0.07] bg-[#0F0F1A] p-6">
            <SectionHeader
              title="Weekly Activity"
              subtitle="Sessions and new signups by day of week"
              action={
                <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white border border-white/[0.08] rounded-lg px-3 py-1.5 transition-colors">
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh
                </button>
              }
            />
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={weeklyActivityData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#64748B", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748B", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ paddingTop: "16px", fontSize: "12px", color: "#94A3B8" }}
                />
                <Line
                  type="monotone"
                  dataKey="sessions"
                  name="Sessions"
                  stroke="#8B5CF6"
                  strokeWidth={2.5}
                  dot={{ fill: "#8B5CF6", r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: "#8B5CF6", strokeWidth: 0 }}
                />
                <Line
                  type="monotone"
                  dataKey="signups"
                  name="Signups"
                  stroke="#22D3EE"
                  strokeWidth={2}
                  dot={{ fill: "#22D3EE", r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: "#22D3EE", strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* ── Transactions + Top Pages ── */}
        <motion.section
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 xl:grid-cols-3 gap-6"
        >
          {/* Transactions Table */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="xl:col-span-2 rounded-2xl border border-white/[0.07] bg-[#0F0F1A] p-6"
          >
            <SectionHeader
              title="Recent Transactions"
              subtitle="Latest billing activity across all plans"
              action={
                <Link
                  href="/dashboard/revenue"
                  className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                >
                  View all →
                </Link>
              }
            />
            <div className="overflow-x-auto -mx-2">
              <table className="w-full min-w-[560px]">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    {["Customer", "Plan", "Amount", "Status", "Date"].map((h) => (
                      <th
                        key={h}
                        className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider pb-3 px-2"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {transactions.map((tx) => (
                    <motion.tr
                      key={tx.id}
                      whileHover={shouldReduceMotion ? {} : { backgroundColor: "rgba(255,255,255,0.02)" }}
                      className="group transition-colors"
                    >
                      <td className="py-3.5 px-2">
                        <div>
                          <p className="text-sm font-medium text-white">{tx.customer}</p>
                          <p className="text-xs text-slate-500">{tx.email}</p>
                        </div>
                      </td>
                      <td className="py-3.5 px-2">
                        <span className="text-xs font-medium text-slate-300 bg-white/[0.06] px-2 py-1 rounded-md">
                          {tx.plan}
                        </span>
                      </td>
                      <td className="py-3.5 px-2">
                        <span className="text-sm font-semibold text-white">
                          ${(tx.amount ?? 0).toLocaleString()}
                        </span>
                      </td>
                      <td className="py-3.5 px-2">
                        <StatusBadge status={tx.status} />
                      </td>
                      <td className="py-3.5 px-2">
                        <span className="text-xs text-slate-500">{tx.date}</span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Top Pages */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="rounded-2xl border border-white/[0.07] bg-[#0F0F1A] p-6"
          >
            <SectionHeader
              title="Top Pages"
              subtitle="Most visited routes this month"
              action={
                <button className="text-slate-500 hover:text-white transition-colors">
                  <Filter className="w-4 h-4" />
                </button>
              }
            />
            <div className="space-y-4">
              {topPages.map((page, i) => {
                const maxViews = topPages[0]?.views ?? 1;
                const pct = Math.round(((page.views ?? 0) / maxViews) * 100);
                return (
                  <motion.div
                    key={page.path}
                    whileHover={shouldReduceMotion ? {} : { x: 2 }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-600 font-mono w-4">{i + 1}</span>
                        <span className="text-sm text-slate-300 font-mono truncate max-w-[140px]">
                          {page.path}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-white">
                        {(page.views ?? 0).toLocaleString()}
                      </span>
                    </div>
                    <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      />
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-slate-600">Bounce: {page.bounce}</span>
                      <span className="text-xs text-slate-600">Avg: {page.duration}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.section>

        {/* ── Quick Links ── */}
        <motion.section {...motionProps(fadeInUp)}>
          <div className="rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 to-purple-600/5 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-white">Explore deeper insights</h2>
                <p className="text-sm text-slate-400 mt-1">
                  Drill into revenue, user behaviour, and account settings.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: "Analytics", href: "/dashboard/analytics", color: "bg-indigo-600 hover:bg-indigo-500" },
                  { label: "Revenue", href: "/dashboard/revenue", color: "bg-purple-600 hover:bg-purple-500" },
                  { label: "Users", href: "/dashboard/users", color: "bg-cyan-600 hover:bg-cyan-500" },
                  { label: "Settings", href: "/dashboard/settings", color: "bg-white/[0.08] hover:bg-white/[0.12]" },
                ].map((btn) => (
                  <motion.div
                    key={btn.href}
                    whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
                  >
                    <Link
                      href={btn.href}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors ${btn.color} shadow-sm`}
                    >
                      {btn.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

      </div>
    </main>
  );
}