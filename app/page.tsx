"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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
} from "recharts";
import { Activity, ArrowRight, TrendingUp, Users, DollarSign, Zap, Shield, BarChart as BarChartIcon, Star, Check, ChevronRight, Sparkles, Globe, Bell, Lock } from 'lucide-react';
import { APP_NAME, APP_TAGLINE } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline Mock Data ─────────────────────────────────────────────────────────

const revenueData = [
  { name: "Jan", value: 28400, secondary: 18200 },
  { name: "Feb", value: 32100, secondary: 21000 },
  { name: "Mar", value: 29800, secondary: 19500 },
  { name: "Apr", value: 38600, secondary: 25300 },
  { name: "May", value: 43200, secondary: 28100 },
  { name: "Jun", value: 47900, secondary: 31400 },
  { name: "Jul", value: 52300, secondary: 34200 },
  { name: "Aug", value: 58100, secondary: 37800 },
  { name: "Sep", value: 61400, secondary: 40100 },
  { name: "Oct", value: 67800, secondary: 44300 },
  { name: "Nov", value: 72500, secondary: 47600 },
  { name: "Dec", value: 81200, secondary: 53100 },
];

const userGrowthData = [
  { name: "Jan", value: 1200 },
  { name: "Feb", value: 1850 },
  { name: "Mar", value: 2400 },
  { name: "Apr", value: 3100 },
  { name: "May", value: 4200 },
  { name: "Jun", value: 5800 },
  { name: "Jul", value: 7300 },
  { name: "Aug", value: 9100 },
  { name: "Sep", value: 11400 },
  { name: "Oct", value: 13800 },
  { name: "Nov", value: 16200 },
  { name: "Dec", value: 19500 },
];

const kpiCards = [
  {
    label: "Monthly Revenue",
    value: "$81,200",
    change: "+18.4%",
    up: true,
    icon: DollarSign,
    color: "from-indigo-500 to-purple-600",
    glow: "shadow-indigo-500/20",
  },
  {
    label: "Active Users",
    value: "19,500",
    change: "+20.4%",
    up: true,
    icon: Users,
    color: "from-cyan-500 to-indigo-500",
    glow: "shadow-cyan-500/20",
  },
  {
    label: "Churn Rate",
    value: "2.1%",
    change: "-0.4%",
    up: true,
    icon: TrendingUp,
    color: "from-emerald-500 to-cyan-500",
    glow: "shadow-emerald-500/20",
  },
  {
    label: "Avg. Session",
    value: "8m 42s",
    change: "+1m 12s",
    up: true,
    icon: Activity,
    color: "from-purple-500 to-pink-500",
    glow: "shadow-purple-500/20",
  },
];

const features = [
  {
    icon: BarChartIcon,
    title: "Real-Time Analytics",
    description:
      "Watch your metrics update live as users interact with your product. No more waiting for daily reports — see what's happening right now.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10 border-indigo-500/20",
  },
  {
    icon: TrendingUp,
    title: "Revenue Intelligence",
    description:
      "Track MRR, ARR, expansion revenue, and churn in one unified view. Understand exactly where your growth is coming from.",
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
  },
  {
    icon: Users,
    title: "User Cohort Analysis",
    description:
      "Segment users by plan, behavior, or acquisition channel. Identify your highest-value cohorts and double down on what works.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/20",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description:
      "Set thresholds for any metric and get notified instantly via Slack, email, or in-app. Never miss a churn spike or revenue milestone.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
  },
  {
    icon: Globe,
    title: "Multi-Region Support",
    description:
      "Analyze performance across geographies. Understand which markets are growing fastest and where to focus your expansion efforts.",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified with SSO, RBAC, and audit logs. Your data stays private, compliant, and fully under your control.",
    color: "text-rose-400",
    bg: "bg-rose-500/10 border-rose-500/20",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Head of Growth, Vercel",
    avatar: "SC",
    avatarColor: "from-indigo-500 to-purple-600",
    quote:
      "Pulse Analytics replaced four separate tools for us. The cohort analysis alone saved us from a pricing mistake that would have cost us $200k in ARR.",
    stars: 5,
  },
  {
    name: "Marcus Webb",
    role: "CEO, Loom",
    avatar: "MW",
    avatarColor: "from-cyan-500 to-indigo-500",
    quote:
      "We went from weekly gut-feel decisions to daily data-driven ones. Our churn dropped 40% in the first quarter after switching to Pulse.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "VP Engineering, Linear",
    avatar: "PN",
    avatarColor: "from-emerald-500 to-cyan-500",
    quote:
      "The real-time dashboard is genuinely beautiful. Our investors ask to see it in every board meeting — it tells the story of our growth better than any slide deck.",
    stars: 5,
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$49",
    period: "/mo",
    description: "Perfect for early-stage SaaS teams getting their analytics foundation right.",
    features: [
      "Up to 5,000 tracked users",
      "Core revenue metrics",
      "7-day data retention",
      "Email alerts",
      "2 team seats",
    ],
    cta: "Start free trial",
    highlighted: false,
    badge: null,
  },
  {
    name: "Growth",
    price: "$149",
    period: "/mo",
    description: "For scaling teams that need deep cohort analysis and real-time insights.",
    features: [
      "Up to 50,000 tracked users",
      "Full revenue intelligence",
      "90-day data retention",
      "Slack + email alerts",
      "10 team seats",
      "Cohort analysis",
      "Custom dashboards",
    ],
    cta: "Start free trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large teams with advanced security, compliance, and scale requirements.",
    features: [
      "Unlimited tracked users",
      "Unlimited data retention",
      "SSO & RBAC",
      "SOC 2 compliance",
      "Unlimited seats",
      "Dedicated CSM",
      "SLA guarantee",
    ],
    cta: "Contact sales",
    highlighted: false,
    badge: null,
  },
];

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({
  active,
  payload,
  label,
  prefix = "$",
}: {
  active?: boolean;
  payload?: { value: number; name: string }[];
  label?: string;
  prefix?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1E1E2E] border border-white/10 rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-xs text-slate-400 mb-1">{label ?? ""}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-semibold text-white">
          {prefix}
          {(p.value ?? 0).toLocaleString()}
        </p>
      ))}
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-[#0A0A14] text-white overflow-x-hidden">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-[100px]" />
          <div className="absolute top-[10%] right-[5%] w-[350px] h-[350px] bg-cyan-500/6 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <motion.div
            variants={shouldReduceMotion ? {} : staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <motion.div
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-sm font-medium mb-8"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Real-time SaaS intelligence — now with AI forecasting
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6"
            >
              <span className="text-white">Analytics that</span>
              <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                drive decisions
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="text-lg sm:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto mb-10"
            >
              {APP_TAGLINE} Monitor revenue, users, and churn in one beautiful
              dashboard — and act before problems become crises.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <motion.div
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.04 }}
                whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
              >
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-base shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-shadow"
                >
                  Open Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.04 }}
                whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
              >
                <Link
                  href="/dashboard/analytics"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/[0.06] border border-white/[0.1] text-white font-semibold text-base hover:bg-white/[0.1] transition-colors"
                >
                  View Analytics
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Social proof strip */}
            <motion.div
              variants={shouldReduceMotion ? {} : fadeIn}
              className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500"
            >
              {["No credit card required", "14-day free trial", "Cancel anytime"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    {item}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>

          {/* ── Dashboard Preview ── */}
          <motion.div
            variants={shouldReduceMotion ? {} : scaleIn}
            initial="hidden"
            animate="visible"
            className="mt-20 relative"
          >
            {/* Glow behind card */}
            <div className="absolute inset-x-[10%] top-4 h-full bg-indigo-600/10 blur-3xl rounded-3xl pointer-events-none" />

            <div className="relative bg-[#16162A]/80 backdrop-blur-sm border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
              {/* Fake browser chrome */}
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/[0.06] bg-[#0F0F1A]/60">
                <div className="w-3 h-3 rounded-full bg-rose-500/70" />
                <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                <div className="ml-4 flex-1 max-w-xs mx-auto bg-white/[0.05] rounded-md px-3 py-1 text-xs text-slate-500 text-center">
                  app.pulseanalytics.io/dashboard
                </div>
              </div>

              {/* KPI row */}
              <div className="p-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
                {kpiCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <motion.div
                      key={card.label}
                      whileHover={{ y: shouldReduceMotion ? 0 : -3 }}
                      className={`bg-[#0F0F1A]/80 border border-white/[0.07] rounded-xl p-4 shadow-lg ${card.glow}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-slate-500 font-medium">
                          {card.label}
                        </span>
                        <div
                          className={`w-7 h-7 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center`}
                        >
                          <Icon className="w-3.5 h-3.5 text-white" />
                        </div>
                      </div>
                      <p className="text-xl font-bold text-white">{card.value}</p>
                      <p className="text-xs text-emerald-400 mt-1 font-medium">
                        {card.change} vs last month
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Chart row */}
              <div className="px-6 pb-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Revenue chart — 2/3 width */}
                <div className="lg:col-span-2 bg-[#0F0F1A]/80 border border-white/[0.07] rounded-xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-semibold text-white">Revenue Overview</p>
                      <p className="text-xs text-slate-500 mt-0.5">MRR vs New Revenue</p>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                      +18.4%
                    </span>
                  </div>
                  <ResponsiveContainer width="100%" height={160}>
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="secGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: "#64748b", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis hide />
                      <Tooltip content={<CustomTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#6366F1"
                        strokeWidth={2}
                        fill="url(#revGrad)"
                      />
                      <Area
                        type="monotone"
                        dataKey="secondary"
                        stroke="#22D3EE"
                        strokeWidth={2}
                        fill="url(#secGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* User growth — 1/3 width */}
                <div className="bg-[#0F0F1A]/80 border border-white/[0.07] rounded-xl p-5">
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-white">User Growth</p>
                    <p className="text-xs text-slate-500 mt-0.5">New signups / month</p>
                  </div>
                  <ResponsiveContainer width="100%" height={160}>
                    <BarChart data={userGrowthData}>
                      <defs>
                        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.9} />
                          <stop offset="100%" stopColor="#6366F1" stopOpacity={0.5} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: "#64748b", fontSize: 9 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis hide />
                      <Tooltip content={<CustomTooltip prefix="" />} />
                      <Bar dataKey="value" fill="url(#barGrad)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            variants={shouldReduceMotion ? {} : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.p
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3"
            >
              Everything you need
            </motion.p>
            <motion.h2
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-5"
            >
              Built for SaaS teams
              <br />
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                that move fast
              </span>
            </motion.h2>
            <motion.p
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="text-slate-400 text-lg max-w-2xl mx-auto"
            >
              From early-stage startups to enterprise scale — Pulse gives every
              team the clarity to grow with confidence.
            </motion.p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? {} : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={shouldReduceMotion ? {} : fadeInUp}
                  whileHover={{ y: shouldReduceMotion ? 0 : -6, scale: shouldReduceMotion ? 1 : 1.01 }}
                  className="group bg-[#16162A]/60 border border-white/[0.07] rounded-2xl p-6 hover:border-white/[0.14] transition-all duration-300 cursor-default"
                >
                  <div
                    className={`w-11 h-11 rounded-xl border ${feature.bg} flex items-center justify-center mb-5`}
                  >
                    <Icon className={`w-5 h-5 ${feature.color}`} />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Social Proof ─────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] bg-indigo-600/6 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            variants={shouldReduceMotion ? {} : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.p
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3"
            >
              Trusted by teams worldwide
            </motion.p>
            <motion.h2
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-5"
            >
              Loved by the teams
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                building tomorrow
              </span>
            </motion.h2>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={shouldReduceMotion ? {} : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {[
              { value: "2,400+", label: "SaaS teams" },
              { value: "$2.1B", label: "Revenue tracked" },
              { value: "99.9%", label: "Uptime SLA" },
              { value: "4.9/5", label: "Average rating" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={shouldReduceMotion ? {} : scaleIn}
                className="text-center bg-[#16162A]/40 border border-white/[0.06] rounded-2xl py-8 px-4"
              >
                <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonials */}
          <motion.div
            variants={shouldReduceMotion ? {} : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={shouldReduceMotion ? {} : fadeInUp}
                whileHover={{ y: shouldReduceMotion ? 0 : -5 }}
                className="bg-[#16162A]/60 border border-white/[0.07] rounded-2xl p-6 hover:border-white/[0.14] transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-xs font-bold text-white`}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-1/4 w-[500px] h-[400px] bg-cyan-600/5 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            variants={shouldReduceMotion ? {} : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-16"
          >
            <motion.p
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3"
            >
              Simple pricing
            </motion.p>
            <motion.h2
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-5"
            >
              Transparent plans,
              <br />
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                no surprises
              </span>
            </motion.h2>
            <motion.p
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="text-slate-400 text-lg max-w-xl mx-auto"
            >
              Start free for 14 days. No credit card required. Upgrade or
              downgrade at any time.
            </motion.p>
          </motion.div>

          <motion.div
            variants={shouldReduceMotion ? {} : staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
          >
            {pricingPlans.map((plan) => (
              <motion.div
                key={plan.name}
                variants={shouldReduceMotion ? {} : fadeInUp}
                whileHover={{ y: shouldReduceMotion ? 0 : -6 }}
                className={`relative rounded-2xl p-7 transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-gradient-to-b from-indigo-600/20 to-purple-600/10 border-2 border-indigo-500/50 shadow-2xl shadow-indigo-500/10"
                    : "bg-[#16162A]/60 border border-white/[0.07] hover:border-white/[0.14]"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-semibold shadow-lg shadow-indigo-500/30">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                <div className="flex items-end gap-1 mb-6">
                  <span className="text-4xl font-extrabold text-white">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-slate-500 text-sm mb-1.5">{plan.period}</span>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <motion.div
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.03 }}
                  whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
                >
                  <Link
                    href="/dashboard"
                    className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                      plan.highlighted
                        ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50"
                        : "bg-white/[0.06] border border-white/[0.1] text-white hover:bg-white/[0.1]"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={shouldReduceMotion ? {} : scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-600/30 via-purple-600/20 to-cyan-600/10 border border-indigo-500/25 p-12 text-center shadow-2xl shadow-indigo-500/10"
          >
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-indigo-500/15 blur-3xl pointer-events-none" />

            <div className="relative">
              <motion.div
                variants={shouldReduceMotion ? {} : fadeInUp}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-6"
              >
                <Zap className="w-3.5 h-3.5" />
                Get started in under 5 minutes
              </motion.div>

              <motion.h2
                variants={shouldReduceMotion ? {} : fadeInUp}
                className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-5"
              >
                Ready to see your
                <br />
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  data come alive?
                </span>
              </motion.h2>

              <motion.p
                variants={shouldReduceMotion ? {} : fadeInUp}
                className="text-slate-400 text-lg max-w-xl mx-auto mb-10"
              >
                Join 2,400+ SaaS teams using {APP_NAME} to make faster, smarter
                decisions. Your first 14 days are completely free.
              </motion.p>

              <motion.div
                variants={shouldReduceMotion ? {} : fadeInUp}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <motion.div
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
                  whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
                >
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-base shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-shadow"
                  >
                    Start free trial
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
                  whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
                >
                  <Link
                    href="/dashboard/analytics"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/[0.07] border border-white/[0.12] text-white font-semibold text-base hover:bg-white/[0.12] transition-colors"
                  >
                    <Shield className="w-4 h-4 text-indigo-400" />
                    View live demo
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}