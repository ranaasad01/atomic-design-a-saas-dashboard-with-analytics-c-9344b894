"use client";

import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Users, TrendingUp, TrendingDown, UserCheck, UserX, UserPlus, Search, Filter, ChevronDown, ChevronUp, ArrowUpDown, Star, Activity, Calendar, DollarSign, Eye, MoreHorizontal } from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const kpiStats = [
  {
    label: "Total Users",
    value: "24,812",
    change: 12.4,
    icon: Users,
    color: "indigo",
    gradient: "from-indigo-500 to-indigo-600",
    glow: "shadow-indigo-500/25",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
  },
  {
    label: "Active Users",
    value: "18,340",
    change: 8.7,
    icon: UserCheck,
    color: "emerald",
    gradient: "from-emerald-500 to-emerald-600",
    glow: "shadow-emerald-500/25",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
  {
    label: "New This Month",
    value: "1,284",
    change: 22.1,
    icon: UserPlus,
    color: "cyan",
    gradient: "from-cyan-500 to-cyan-600",
    glow: "shadow-cyan-500/25",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    label: "Churned Users",
    value: "312",
    change: -4.3,
    icon: UserX,
    color: "rose",
    gradient: "from-rose-500 to-rose-600",
    glow: "shadow-rose-500/25",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
  },
];

const growthData = [
  { name: "Jan", total: 14200, active: 10800, new: 620, churned: 180 },
  { name: "Feb", total: 15100, active: 11400, new: 740, churned: 210 },
  { name: "Mar", total: 16400, active: 12200, new: 890, churned: 195 },
  { name: "Apr", total: 17800, active: 13100, new: 1020, churned: 240 },
  { name: "May", total: 19200, active: 14300, new: 1180, churned: 260 },
  { name: "Jun", total: 20600, active: 15400, new: 1240, churned: 290 },
  { name: "Jul", total: 21900, active: 16200, new: 1100, churned: 310 },
  { name: "Aug", total: 22800, active: 16900, new: 980, churned: 280 },
  { name: "Sep", total: 23400, active: 17400, new: 1050, churned: 295 },
  { name: "Oct", total: 23900, active: 17800, new: 1120, churned: 305 },
  { name: "Nov", total: 24400, active: 18100, new: 1200, churned: 315 },
  { name: "Dec", total: 24812, active: 18340, new: 1284, churned: 312 },
];

const planDistribution = [
  { name: "Free", value: 12400, color: "#6366F1" },
  { name: "Pro", value: 8900, color: "#8B5CF6" },
  { name: "Enterprise", value: 3512, color: "#22D3EE" },
];

const acquisitionData = [
  { name: "Organic", value: 8420 },
  { name: "Referral", value: 5310 },
  { name: "Paid Ads", value: 4890 },
  { name: "Social", value: 3620 },
  { name: "Direct", value: 2572 },
];

interface UserRow {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "Pro" | "Enterprise";
  status: "active" | "churned" | "trial";
  joined: string;
  mrr: number;
  lastSeen: string;
  country: string;
  sessions: number;
}

const mockUsers: UserRow[] = [
  { id: "u001", name: "Sophia Hartwell", email: "sophia@acmecorp.io", plan: "Enterprise", status: "active", joined: "2024-01-12", mrr: 1200, lastSeen: "2 min ago", country: "US", sessions: 342 },
  { id: "u002", name: "Marcus Chen", email: "m.chen@techflow.com", plan: "Pro", status: "active", joined: "2024-02-03", mrr: 79, lastSeen: "1h ago", country: "SG", sessions: 218 },
  { id: "u003", name: "Priya Nair", email: "priya.nair@devstudio.in", plan: "Pro", status: "active", joined: "2024-01-28", mrr: 79, lastSeen: "3h ago", country: "IN", sessions: 195 },
  { id: "u004", name: "James Okafor", email: "james@launchpad.ng", plan: "Free", status: "trial", joined: "2024-12-01", mrr: 0, lastSeen: "5h ago", country: "NG", sessions: 47 },
  { id: "u005", name: "Elena Vasquez", email: "elena@growthly.mx", plan: "Enterprise", status: "active", joined: "2023-11-15", mrr: 1200, lastSeen: "Yesterday", country: "MX", sessions: 512 },
  { id: "u006", name: "Tom Bergmann", email: "t.bergmann@skalify.de", plan: "Pro", status: "active", joined: "2024-03-07", mrr: 79, lastSeen: "Yesterday", country: "DE", sessions: 163 },
  { id: "u007", name: "Aisha Kamara", email: "aisha@nexusai.co", plan: "Free", status: "active", joined: "2024-04-19", mrr: 0, lastSeen: "2 days ago", country: "UK", sessions: 88 },
  { id: "u008", name: "Ryan Kowalski", email: "ryan.k@buildfast.pl", plan: "Pro", status: "churned", joined: "2023-09-22", mrr: 0, lastSeen: "14 days ago", country: "PL", sessions: 74 },
  { id: "u009", name: "Mei Lin", email: "mei@cloudpeak.cn", plan: "Enterprise", status: "active", joined: "2023-12-01", mrr: 1200, lastSeen: "3h ago", country: "CN", sessions: 401 },
  { id: "u010", name: "Carlos Reyes", email: "c.reyes@pixelcraft.ar", plan: "Free", status: "trial", joined: "2024-11-28", mrr: 0, lastSeen: "1h ago", country: "AR", sessions: 29 },
  { id: "u011", name: "Fatima Al-Rashid", email: "fatima@datasync.ae", plan: "Pro", status: "active", joined: "2024-05-14", mrr: 79, lastSeen: "4h ago", country: "AE", sessions: 237 },
  { id: "u012", name: "Noah Petersen", email: "noah@loopback.dk", plan: "Free", status: "churned", joined: "2024-02-28", mrr: 0, lastSeen: "30 days ago", country: "DK", sessions: 12 },
];

type SortField = "name" | "plan" | "status" | "joined" | "mrr" | "sessions";
type SortDir = "asc" | "desc";

const planOrder = { Free: 0, Pro: 1, Enterprise: 2 };
const statusOrder = { trial: 0, active: 1, churned: 2 };

const planBadge: Record<string, string> = {
  Free: "bg-slate-500/15 text-slate-300 border-slate-500/25",
  Pro: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
  Enterprise: "bg-purple-500/15 text-purple-300 border-purple-500/25",
};

const statusBadge: Record<string, string> = {
  active: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
  trial: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
  churned: "bg-rose-500/15 text-rose-300 border-rose-500/25",
};

const statusDot: Record<string, string> = {
  active: "bg-emerald-400",
  trial: "bg-cyan-400",
  churned: "bg-rose-400",
};

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1E1E2E] border border-white/10 rounded-xl p-3 shadow-xl text-xs">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-slate-300 capitalize">{entry.name}:</span>
          <span className="text-white font-semibold">{(entry.value ?? 0).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

// ─── Page Component ───────────────────────────────────────────────────────────

export default function UsersPage() {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [sortField, setSortField] = useState<SortField>("mrr");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [chartView, setChartView] = useState<"growth" | "acquisition">("growth");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const filteredUsers = useMemo(() => {
    let rows = [...mockUsers];
    if (search.trim()) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (u) =>
          (u.name ?? "").toLowerCase().includes(q) ||
          (u.email ?? "").toLowerCase().includes(q) ||
          (u.country ?? "").toLowerCase().includes(q)
      );
    }
    if (planFilter !== "All") rows = rows.filter((u) => u.plan === planFilter);
    if (statusFilter !== "All") rows = rows.filter((u) => u.status === statusFilter);

    rows.sort((a, b) => {
      let cmp = 0;
      if (sortField === "name") cmp = (a.name ?? "").localeCompare(b.name ?? "");
      else if (sortField === "plan") cmp = (planOrder[a.plan] ?? 0) - (planOrder[b.plan] ?? 0);
      else if (sortField === "status") cmp = (statusOrder[a.status] ?? 0) - (statusOrder[b.status] ?? 0);
      else if (sortField === "joined") cmp = (a.joined ?? "").localeCompare(b.joined ?? "");
      else if (sortField === "mrr") cmp = (a.mrr ?? 0) - (b.mrr ?? 0);
      else if (sortField === "sessions") cmp = (a.sessions ?? 0) - (b.sessions ?? 0);
      return sortDir === "asc" ? cmp : -cmp;
    });
    return rows;
  }, [search, planFilter, statusFilter, sortField, sortDir]);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="w-3.5 h-3.5 text-slate-600" />;
    return sortDir === "asc" ? (
      <ChevronUp className="w-3.5 h-3.5 text-indigo-400" />
    ) : (
      <ChevronDown className="w-3.5 h-3.5 text-indigo-400" />
    );
  };

  return (
    <main className="min-h-screen bg-[#0F0F1A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

        {/* ── Header ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Users className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                User Management
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Users & Growth Metrics
            </h1>
            <p className="mt-1.5 text-slate-400 text-sm">
              Monitor user acquisition, engagement, and lifecycle across all plans.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 bg-white/[0.04] border border-white/[0.07] rounded-lg px-3 py-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>Last updated: Dec 2024</span>
          </div>
        </motion.div>

        {/* ── KPI Cards ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {kpiStats.map((stat) => {
            const Icon = stat.icon;
            const isPositive = stat.change >= 0;
            return (
              <motion.div
                key={stat.label}
                variants={shouldReduceMotion ? {} : scaleIn}
                whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.02 }}
                className={`relative overflow-hidden rounded-2xl border ${stat.border} ${stat.bg} p-5 cursor-default`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg ${stat.glow}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                      isPositive
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    {isPositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {isPositive ? "+" : ""}
                    {stat.change}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.label}</p>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-white/[0.02] blur-xl" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Charts Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Growth Chart */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <div>
                <h2 className="text-base font-semibold text-white">User Growth</h2>
                <p className="text-xs text-slate-500 mt-0.5">Total vs active users over 12 months</p>
              </div>
              <div className="flex items-center gap-1 bg-white/[0.05] rounded-lg p-1">
                {(["growth", "acquisition"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setChartView(v)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      chartView === v
                        ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {v.charAt(0).toUpperCase() + v.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                {chartView === "growth" ? (
                  <AreaChart data={growthData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="total" stroke="#6366F1" strokeWidth={2} fill="url(#totalGrad)" name="total" />
                    <Area type="monotone" dataKey="active" stroke="#22D3EE" strokeWidth={2} fill="url(#activeGrad)" name="active" />
                  </AreaChart>
                ) : (
                  <BarChart data={acquisitionData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.9} />
                        <stop offset="100%" stopColor="#6366F1" stopOpacity={0.7} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" fill="url(#barGrad)" radius={[6, 6, 0, 0]} name="users" />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Plan Distribution */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6"
          >
            <h2 className="text-base font-semibold text-white mb-1">Plan Distribution</h2>
            <p className="text-xs text-slate-500 mb-5">Users by subscription tier</p>
            <div className="h-44 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={planDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={76}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {planDistribution.map((entry, i) => (
                      <Cell key={`cell-${i}`} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0];
                      return (
                        <div className="bg-[#1E1E2E] border border-white/10 rounded-xl p-3 shadow-xl text-xs">
                          <p className="text-white font-semibold">{d?.name}</p>
                          <p className="text-slate-400">{(d?.value ?? 0).toLocaleString()} users</p>
                        </div>
                      );
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2.5 mt-2">
              {planDistribution.map((p) => {
                const total = planDistribution.reduce((s, x) => s + x.value, 0);
                const pct = total > 0 ? ((p.value / total) * 100).toFixed(1) : "0.0";
                return (
                  <div key={p.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                      <span className="text-slate-300">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">{p.value.toLocaleString()}</span>
                      <span className="text-white font-semibold w-10 text-right">{pct}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ── Monthly New vs Churned ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6"
        >
          <div className="mb-6">
            <h2 className="text-base font-semibold text-white">New vs Churned Users</h2>
            <p className="text-xs text-slate-500 mt-0.5">Monthly acquisition and churn comparison</p>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growthData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barGap={4}>
                <defs>
                  <linearGradient id="newGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity={0.7} />
                  </linearGradient>
                  <linearGradient id="churnGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F43F5E" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#F43F5E" stopOpacity={0.5} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: "11px", color: "#94A3B8", paddingTop: "12px" }}
                  formatter={(value) => <span style={{ color: "#94A3B8" }}>{value}</span>}
                />
                <Bar dataKey="new" fill="url(#newGrad)" radius={[4, 4, 0, 0]} name="new" />
                <Bar dataKey="churned" fill="url(#churnGrad)" radius={[4, 4, 0, 0]} name="churned" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ── User Table ── */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.03] overflow-hidden"
        >
          {/* Table Header */}
          <div className="p-6 border-b border-white/[0.06]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-white">User Directory</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {filteredUsers.length} of {mockUsers.length} users
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search users…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 pr-3 py-2 text-xs bg-white/[0.05] border border-white/[0.08] rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.07] transition-all w-full sm:w-48"
                  />
                </div>
                {/* Plan filter */}
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                  <select
                    value={planFilter}
                    onChange={(e) => setPlanFilter(e.target.value)}
                    className="pl-9 pr-3 py-2 text-xs bg-white/[0.05] border border-white/[0.08] rounded-lg text-slate-300 focus:outline-none focus:border-indigo-500/50 transition-all appearance-none cursor-pointer"
                  >
                    {["All", "Free", "Pro", "Enterprise"].map((p) => (
                      <option key={p} value={p} className="bg-[#1E1E2E]">{p}</option>
                    ))}
                  </select>
                </div>
                {/* Status filter */}
                <div className="relative">
                  <Activity className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="pl-9 pr-3 py-2 text-xs bg-white/[0.05] border border-white/[0.08] rounded-lg text-slate-300 focus:outline-none focus:border-indigo-500/50 transition-all appearance-none cursor-pointer"
                  >
                    {["All", "active", "trial", "churned"].map((s) => (
                      <option key={s} value={s} className="bg-[#1E1E2E]">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.05]">
                  {[
                    { label: "User", field: "name" as SortField },
                    { label: "Plan", field: "plan" as SortField },
                    { label: "Status", field: "status" as SortField },
                    { label: "Joined", field: "joined" as SortField },
                    { label: "MRR", field: "mrr" as SortField },
                    { label: "Sessions", field: "sessions" as SortField },
                    { label: "", field: null },
                  ].map((col) => (
                    <th
                      key={col.label}
                      onClick={() => col.field && handleSort(col.field)}
                      className={`px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap ${
                        col.field ? "cursor-pointer hover:text-slate-300 transition-colors select-none" : ""
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {col.label}
                        {col.field && <SortIcon field={col.field} />}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user, i) => (
                  <motion.tr
                    key={user.id}
                    initial={shouldReduceMotion ? {} : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                    whileHover={shouldReduceMotion ? {} : { backgroundColor: "rgba(255,255,255,0.025)" }}
                    className="border-b border-white/[0.04] last:border-0 transition-colors"
                  >
                    {/* User */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0 shadow-md shadow-indigo-500/20">
                          {(user.name ?? "?").split(" ").map((n) => n[0] ?? "").join("").slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{user.name ?? "—"}</p>
                          <p className="text-xs text-slate-500">{user.email ?? "—"}</p>
                        </div>
                      </div>
                    </td>
                    {/* Plan */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${planBadge[user.plan] ?? ""}`}>
                        {user.plan === "Enterprise" && <Star className="w-3 h-3" />}
                        {user.plan ?? "—"}
                      </span>
                    </td>
                    {/* Status */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusBadge[user.status] ?? ""}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusDot[user.status] ?? "bg-slate-400"}`} />
                        {(user.status ?? "—").charAt(0).toUpperCase() + (user.status ?? "").slice(1)}
                      </span>
                    </td>
                    {/* Joined */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-slate-600" />
                        {user.joined ?? "—"}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5 pl-5">{user.lastSeen ?? ""}</p>
                    </td>
                    {/* MRR */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-sm font-semibold text-white">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                        {(user.mrr ?? 0).toLocaleString()}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">{user.country ?? ""}</p>
                    </td>
                    {/* Sessions */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs text-slate-300">
                        <Eye className="w-3.5 h-3.5 text-slate-500" />
                        {(user.sessions ?? 0).toLocaleString()}
                      </div>
                    </td>
                    {/* Actions */}
                    <td className="px-5 py-4 whitespace-nowrap">
                      <motion.button
                        whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
                        whileTap={shouldReduceMotion ? {} : { scale: 0.9 }}
                        className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-slate-500 hover:text-white hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all"
                        aria-label="More options"
                      >
                        <MoreHorizontal className="w-3.5 h-3.5" />
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-slate-500 text-sm">
                      No users match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-5 py-3.5 border-t border-white/[0.05] flex items-center justify-between">
            <p className="text-xs text-slate-500">
              Showing <span className="text-slate-300 font-medium">{filteredUsers.length}</span> users
            </p>
            <div className="flex items-center gap-1">
              {["1", "2", "3", "…", "12"].map((p) => (
                <button
                  key={p}
                  className={`w-7 h-7 rounded-md text-xs font-medium transition-all ${
                    p === "1"
                      ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                      : "text-slate-500 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </main>
  );
}