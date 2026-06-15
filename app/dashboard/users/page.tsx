"use client";

import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Users, TrendingUp, TrendingDown, Search, ChevronUp, ChevronDown, ArrowUpDown, Star, Activity, UserCheck, UserX, Clock } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const userGrowthData = [
  { name: "Jan", total: 1240, active: 980, churned: 260 },
  { name: "Feb", total: 1480, active: 1190, churned: 290 },
  { name: "Mar", total: 1720, active: 1400, churned: 320 },
  { name: "Apr", total: 2010, active: 1650, churned: 360 },
  { name: "May", total: 2380, active: 1970, churned: 410 },
  { name: "Jun", total: 2750, active: 2290, churned: 460 },
  { name: "Jul", total: 3100, active: 2600, churned: 500 },
  { name: "Aug", total: 3520, active: 2970, churned: 550 },
  { name: "Sep", total: 3890, active: 3290, churned: 600 },
  { name: "Oct", total: 4310, active: 3660, churned: 650 },
  { name: "Nov", total: 4780, active: 4070, churned: 710 },
  { name: "Dec", total: 5240, active: 4480, churned: 760 },
];

const kpiStats = [
  {
    label: "Total Users",
    value: "5,240",
    change: 12.4,
    icon: Users,
    color: "indigo",
  },
  {
    label: "Active Users",
    value: "4,480",
    change: 9.8,
    icon: UserCheck,
    color: "emerald",
  },
  {
    label: "Churned Users",
    value: "760",
    change: -3.2,
    icon: UserX,
    color: "rose",
  },
  {
    label: "Trial Users",
    value: "312",
    change: 18.6,
    icon: Clock,
    color: "amber",
  },
];

interface UserRow {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "Pro" | "Enterprise";
  status: "active" | "churned" | "trial";
  joined: string;
  mrr: number;
  sessions: number;
  country: string;
}

const mockUsers: UserRow[] = [
  {
    id: "u1",
    name: "Sophia Hartwell",
    email: "sophia@acmecorp.io",
    plan: "Enterprise",
    status: "active",
    joined: "2024-01-12",
    mrr: 499,
    sessions: 142,
    country: "US",
  },
  {
    id: "u2",
    name: "Marcus Chen",
    email: "m.chen@devstudio.co",
    plan: "Pro",
    status: "active",
    joined: "2024-02-03",
    mrr: 79,
    sessions: 87,
    country: "CA",
  },
  {
    id: "u3",
    name: "Priya Nair",
    email: "priya@growthlab.in",
    plan: "Pro",
    status: "active",
    joined: "2024-02-18",
    mrr: 79,
    sessions: 64,
    country: "IN",
  },
  {
    id: "u4",
    name: "James Okafor",
    email: "james.o@fintech.ng",
    plan: "Enterprise",
    status: "active",
    joined: "2024-03-05",
    mrr: 499,
    sessions: 211,
    country: "NG",
  },
  {
    id: "u5",
    name: "Elena Vasquez",
    email: "elena@cloudbase.es",
    plan: "Free",
    status: "trial",
    joined: "2024-11-01",
    mrr: 0,
    sessions: 12,
    country: "ES",
  },
  {
    id: "u6",
    name: "Tom Bergström",
    email: "tom@nordic.se",
    plan: "Pro",
    status: "churned",
    joined: "2024-04-22",
    mrr: 0,
    sessions: 3,
    country: "SE",
  },
  {
    id: "u7",
    name: "Aisha Kamara",
    email: "aisha@saasify.com",
    plan: "Enterprise",
    status: "active",
    joined: "2024-05-14",
    mrr: 499,
    sessions: 178,
    country: "UK",
  },
  {
    id: "u8",
    name: "Luca Ferretti",
    email: "luca@designhub.it",
    plan: "Pro",
    status: "active",
    joined: "2024-06-09",
    mrr: 79,
    sessions: 55,
    country: "IT",
  },
  {
    id: "u9",
    name: "Yuki Tanaka",
    email: "yuki@techwave.jp",
    plan: "Free",
    status: "trial",
    joined: "2024-11-20",
    mrr: 0,
    sessions: 8,
    country: "JP",
  },
  {
    id: "u10",
    name: "Rachel Kim",
    email: "rachel@launchpad.kr",
    plan: "Pro",
    status: "active",
    joined: "2024-07-30",
    mrr: 79,
    sessions: 93,
    country: "KR",
  },
  {
    id: "u11",
    name: "David Osei",
    email: "david@startupgh.com",
    plan: "Free",
    status: "churned",
    joined: "2024-08-11",
    mrr: 0,
    sessions: 1,
    country: "GH",
  },
  {
    id: "u12",
    name: "Nina Petrov",
    email: "nina@dataflow.ru",
    plan: "Enterprise",
    status: "active",
    joined: "2024-09-03",
    mrr: 499,
    sessions: 134,
    country: "RU",
  },
];

type SortKey = keyof UserRow;
type SortDir = "asc" | "desc";

const planColors: Record<string, string> = {
  Free: "bg-slate-700/60 text-slate-300 border-slate-600/40",
  Pro: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  Enterprise: "bg-purple-500/20 text-purple-300 border-purple-500/30",
};

const statusColors: Record<string, string> = {
  active: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  churned: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  trial: "bg-amber-500/20 text-amber-300 border-amber-500/30",
};

const colorMap: Record<string, string> = {
  indigo: "from-indigo-500/20 to-indigo-600/10 border-indigo-500/20 text-indigo-400",
  emerald: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/20 text-emerald-400",
  rose: "from-rose-500/20 to-rose-600/10 border-rose-500/20 text-rose-400",
  amber: "from-amber-500/20 to-amber-600/10 border-amber-500/20 text-amber-400",
};

const iconBgMap: Record<string, string> = {
  indigo: "bg-indigo-500/20 text-indigo-400",
  emerald: "bg-emerald-500/20 text-emerald-400",
  rose: "bg-rose-500/20 text-rose-400",
  amber: "bg-amber-500/20 text-amber-400",
};

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-[#1E1E2E] border border-white/10 rounded-xl px-4 py-3 shadow-xl text-sm">
      <p className="text-slate-400 font-medium mb-2">{label ?? ""}</p>
      {(payload ?? []).map((entry: any) => (
        <div key={entry?.dataKey ?? ""} className="flex items-center gap-2 mb-1">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: entry?.color ?? "#6366F1" }}
          />
          <span className="text-slate-300 capitalize">{entry?.name ?? ""}</span>
          <span className="text-white font-semibold ml-auto pl-4">
            {(entry?.value ?? 0).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function UsersPage() {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("mrr");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [planFilter, setPlanFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const filteredUsers = useMemo(() => {
    let rows = [...(mockUsers ?? [])];
    const q = (search ?? "").toLowerCase().trim();
    if (q) {
      rows = rows.filter(
        (u) =>
          (u.name ?? "").toLowerCase().includes(q) ||
          (u.email ?? "").toLowerCase().includes(q) ||
          (u.country ?? "").toLowerCase().includes(q)
      );
    }
    if (planFilter !== "All") {
      rows = rows.filter((u) => u.plan === planFilter);
    }
    if (statusFilter !== "All") {
      rows = rows.filter((u) => u.status === statusFilter);
    }
    rows.sort((a, b) => {
      const av = a[sortKey] ?? "";
      const bv = b[sortKey] ?? "";
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return rows;
  }, [search, sortKey, sortDir, planFilter, statusFilter]);

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown className="w-3.5 h-3.5 text-slate-600" />;
    return sortDir === "asc" ? (
      <ChevronUp className="w-3.5 h-3.5 text-indigo-400" />
    ) : (
      <ChevronDown className="w-3.5 h-3.5 text-indigo-400" />
    );
  };

  return (
    <main className="min-h-screen bg-[#0F0F1A] text-white">
      {/* Page header */}
      <div className="border-b border-white/[0.06] bg-[#0F0F1A]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                <Users className="w-4 h-4 text-indigo-400" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Users
              </h1>
            </div>
            <p className="text-slate-400 text-sm mt-1 ml-11">
              Monitor user growth, activity, and subscription health across your platform.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* KPI Cards */}
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {(kpiStats ?? []).map((stat) => {
            const Icon = stat.icon;
            const isPositive = (stat.change ?? 0) >= 0;
            return (
              <motion.div
                key={stat.label}
                variants={shouldReduceMotion ? {} : scaleIn}
                whileHover={shouldReduceMotion ? {} : { y: -3, scale: 1.01 }}
                className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br ${colorMap[stat.color] ?? colorMap.indigo} p-5 cursor-default`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconBgMap[stat.color] ?? iconBgMap.indigo}`}>
                    <Icon className="w-4.5 h-4.5" style={{ width: 18, height: 18 }} />
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
                      isPositive
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-rose-500/20 text-rose-400"
                    }`}
                  >
                    {isPositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {Math.abs(stat.change ?? 0)}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-white tracking-tight">
                  {stat.value ?? "—"}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{stat.label ?? ""}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* User Growth Chart */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl border border-white/[0.07] bg-[#16162A] p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">User Growth</h2>
              <p className="text-sm text-slate-400 mt-0.5">
                Total, active, and churned users over the past 12 months
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded bg-indigo-400 inline-block" />
                Total
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded bg-emerald-400 inline-block" />
                Active
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded bg-rose-400 inline-block" />
                Churned
              </span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={userGrowthData}
                margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradChurned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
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
                  tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="total"
                  name="Total"
                  stroke="#6366F1"
                  strokeWidth={2}
                  fill="url(#gradTotal)"
                  dot={false}
                />
                <Area
                  type="monotone"
                  dataKey="active"
                  name="Active"
                  stroke="#10B981"
                  strokeWidth={2}
                  fill="url(#gradActive)"
                  dot={false}
                />
                <Area
                  type="monotone"
                  dataKey="churned"
                  name="Churned"
                  stroke="#F43F5E"
                  strokeWidth={2}
                  fill="url(#gradChurned)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* User Table */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-2xl border border-white/[0.07] bg-[#16162A] overflow-hidden"
        >
          {/* Table header / filters */}
          <div className="p-5 border-b border-white/[0.06] flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">All Users</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {filteredUsers.length} of {mockUsers.length} users
              </p>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search users…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value ?? "")}
                  className="pl-8 pr-3 py-1.5 text-sm bg-white/[0.05] border border-white/[0.08] rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 w-44"
                />
              </div>
              {/* Plan filter */}
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value ?? "All")}
                className="text-sm bg-white/[0.05] border border-white/[0.08] rounded-lg text-slate-300 px-3 py-1.5 focus:outline-none focus:border-indigo-500/50 cursor-pointer"
              >
                {["All", "Free", "Pro", "Enterprise"].map((p) => (
                  <option key={p} value={p} className="bg-[#1E1E2E]">
                    {p}
                  </option>
                ))}
              </select>
              {/* Status filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value ?? "All")}
                className="text-sm bg-white/[0.05] border border-white/[0.08] rounded-lg text-slate-300 px-3 py-1.5 focus:outline-none focus:border-indigo-500/50 cursor-pointer"
              >
                {["All", "active", "trial", "churned"].map((s) => (
                  <option key={s} value={s} className="bg-[#1E1E2E] capitalize">
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.05]">
                  {[
                    { label: "User", key: "name" as SortKey },
                    { label: "Plan", key: "plan" as SortKey },
                    { label: "Status", key: "status" as SortKey },
                    { label: "MRR", key: "mrr" as SortKey },
                    { label: "Sessions", key: "sessions" as SortKey },
                    { label: "Joined", key: "joined" as SortKey },
                    { label: "Country", key: "country" as SortKey },
                  ].map((col) => (
                    <th
                      key={col.key}
                      onClick={() => handleSort(col.key)}
                      className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-300 transition-colors select-none"
                    >
                      <span className="flex items-center gap-1.5">
                        {col.label}
                        <SortIcon col={col.key} />
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(filteredUsers ?? []).map((user, i) => (
                  <motion.tr
                    key={user.id ?? i}
                    initial={shouldReduceMotion ? {} : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03, duration: 0.3 }}
                    whileHover={shouldReduceMotion ? {} : { backgroundColor: "rgba(99,102,241,0.04)" }}
                    className="border-b border-white/[0.04] last:border-0 transition-colors"
                  >
                    {/* User */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                          {(user.name ?? "?").charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-white leading-tight">
                            {user.name ?? "—"}
                          </p>
                          <p className="text-xs text-slate-500">{user.email ?? "—"}</p>
                        </div>
                      </div>
                    </td>
                    {/* Plan */}
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${planColors[user.plan] ?? planColors.Free}`}
                      >
                        {user.plan === "Enterprise" && (
                          <Star className="w-3 h-3" />
                        )}
                        {user.plan ?? "—"}
                      </span>
                    </td>
                    {/* Status */}
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColors[user.status] ?? statusColors.active}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            user.status === "active"
                              ? "bg-emerald-400"
                              : user.status === "trial"
                              ? "bg-amber-400"
                              : "bg-rose-400"
                          }`}
                        />
                        {(user.status ?? "").charAt(0).toUpperCase() +
                          (user.status ?? "").slice(1)}
                      </span>
                    </td>
                    {/* MRR */}
                    <td className="px-5 py-3.5">
                      <span className="font-semibold text-white">
                        ${(user.mrr ?? 0).toLocaleString()}
                      </span>
                    </td>
                    {/* Sessions */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 max-w-[60px] h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-indigo-500"
                            style={{
                              width: `${Math.min(100, ((user.sessions ?? 0) / 220) * 100)}%`,
                            }}
                          />
                        </div>
                        <span className="text-slate-300">{user.sessions ?? 0}</span>
                      </div>
                    </td>
                    {/* Joined */}
                    <td className="px-5 py-3.5 text-slate-400">
                      {user.joined
                        ? new Date(user.joined).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "—"}
                    </td>
                    {/* Country */}
                    <td className="px-5 py-3.5">
                      <span className="text-slate-300 font-mono text-xs bg-white/[0.05] px-2 py-0.5 rounded">
                        {user.country ?? "—"}
                      </span>
                    </td>
                  </motion.tr>
                ))}
                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-slate-500">
                      No users match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Bottom insight strip */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            {
              icon: Activity,
              label: "Avg. Sessions / User",
              value: "74.3",
              sub: "Last 30 days",
              color: "indigo",
            },
            {
              icon: TrendingUp,
              label: "Net User Growth",
              value: "+312",
              sub: "This month",
              color: "emerald",
            },
            {
              icon: Star,
              label: "Enterprise Accounts",
              value: "4",
              sub: "$1,996 MRR",
              color: "purple",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                whileHover={shouldReduceMotion ? {} : { y: -2 }}
                className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#16162A] px-5 py-4"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    item.color === "purple"
                      ? "bg-purple-500/20 text-purple-400"
                      : item.color === "emerald"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-indigo-500/20 text-indigo-400"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xl font-bold text-white">{item.value ?? "—"}</p>
                  <p className="text-xs text-slate-400">{item.label ?? ""}</p>
                  <p className="text-xs text-slate-600">{item.sub ?? ""}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </main>
  );
}