"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { APP_NAME, BRAND_COLORS } from "@/lib/data";
import { fadeInUp, fadeIn, scaleIn, staggerContainer } from "@/lib/motion";
import { Activity, Mail, Lock, Eye, EyeOff, ArrowRight, Check, Sparkles, Code2 as Github, MessageCircle as Twitter } from 'lucide-react';

const FEATURES = [
  { icon: "📊", text: "Real-time analytics dashboard" },
  { icon: "💰", text: "Revenue & MRR tracking" },
  { icon: "👥", text: "User cohort analysis" },
  { icon: "🔔", text: "Smart churn alerts" },
];

const TESTIMONIALS = [
  {
    name: "Sarah Chen",
    role: "Head of Growth, Vercel",
    avatar: "/images/sarah-chen-avatar.jpg",
    quote: "Pulse Analytics cut our reporting time by 80%. Indispensable.",
  },
  {
    name: "Marcus Webb",
    role: "CTO, Linear",
    avatar: "/images/marcus-webb-avatar.jpg",
    quote: "The best SaaS analytics tool we've ever used. Period.",
  },
];

export default function SignInPage() {
  const shouldReduceMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    // Simulate async sign-in
    await new Promise((res) => setTimeout(res, 1200));
    setLoading(false);
    // Redirect to dashboard (mock)
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen bg-[#0F0F1A] flex">
      {/* ── Left panel: branding + social proof ── */}
      <motion.aside
        variants={shouldReduceMotion ? {} : fadeIn}
        initial="hidden"
        animate="visible"
        className="hidden lg:flex lg:w-[52%] xl:w-[55%] flex-col justify-between relative overflow-hidden bg-gradient-to-br from-[#0F0F1A] via-[#13132A] to-[#0A0A14] border-r border-white/[0.06] p-12 xl:p-16"
      >
        {/* Background glow orbs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-purple-600/15 blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-cyan-500/10 blur-[90px] pointer-events-none" />

        {/* Logo */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">{APP_NAME}</span>
        </motion.div>

        {/* Hero copy */}
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex-1 flex flex-col justify-center py-12"
        >
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-6 w-fit"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Trusted by 2,400+ SaaS teams
          </motion.div>

          <motion.h1
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="text-4xl xl:text-5xl font-bold text-white leading-tight mb-5"
          >
            Your growth story,{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              told in data.
            </span>
          </motion.h1>

          <motion.p
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="text-slate-400 text-lg leading-relaxed mb-10 max-w-md"
          >
            Sign in to access real-time revenue metrics, user analytics, and
            intelligent churn predictions — all in one place.
          </motion.p>

          {/* Feature list */}
          <motion.ul
            variants={shouldReduceMotion ? {} : staggerContainer}
            className="space-y-3 mb-12"
          >
            {FEATURES.map((f) => (
              <motion.li
                key={f.text}
                variants={shouldReduceMotion ? {} : fadeInUp}
                className="flex items-center gap-3 text-slate-300 text-sm"
              >
                <span className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-base flex-shrink-0">
                  {f.icon}
                </span>
                {f.text}
              </motion.li>
            ))}
          </motion.ul>

          {/* Testimonials */}
          <motion.div
            variants={shouldReduceMotion ? {} : staggerContainer}
            className="space-y-4"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.name}
                variants={shouldReduceMotion ? {} : scaleIn}
                className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.04] border border-white/[0.07] backdrop-blur-sm"
              >
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-9 h-9 rounded-full object-cover flex-shrink-0 ring-2 ring-indigo-500/30"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=6366F1&color=fff&size=36`;
                  }}
                />
                <div>
                  <p className="text-slate-300 text-sm leading-snug mb-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className="text-slate-500 text-xs">
                    {t.name} · {t.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom stats bar */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-3 gap-4 pt-8 border-t border-white/[0.06]"
        >
          {[
            { value: "$2.4M", label: "MRR tracked" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "2,400+", label: "Teams" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-white font-bold text-xl">{stat.value}</p>
              <p className="text-slate-500 text-xs mt-0.5">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.aside>

      {/* ── Right panel: sign-in form ── */}
      <main className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10">
        <motion.div
          variants={shouldReduceMotion ? {} : scaleIn}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">{APP_NAME}</span>
          </div>

          {/* Heading */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            animate="visible"
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
            <p className="text-slate-400 text-sm">
              Sign in to your {APP_NAME} account to continue.
            </p>
          </motion.div>

          {/* Social sign-in */}
          <motion.div
            variants={shouldReduceMotion ? {} : staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-3 mb-6"
          >
            {[
              { icon: Github, label: "GitHub" },
              { icon: Twitter, label: "Twitter" },
            ].map(({ icon: Icon, label }) => (
              <motion.button
                key={label}
                variants={shouldReduceMotion ? {} : fadeInUp}
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.02, y: shouldReduceMotion ? 0 : -1 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.1] text-slate-300 text-sm font-medium hover:bg-white/[0.09] hover:border-white/[0.18] hover:text-white transition-all"
              >
                <Icon className="w-4 h-4" />
                {label}
              </motion.button>
            ))}
          </motion.div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/[0.08]" />
            <span className="text-slate-600 text-xs">or continue with email</span>
            <div className="flex-1 h-px bg-white/[0.08]" />
          </div>

          {/* Form */}
          <motion.form
            variants={shouldReduceMotion ? {} : staggerContainer}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit}
            className="space-y-4"
            noValidate
          >
            {/* Email */}
            <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300 mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.1] text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/60 transition-all hover:border-white/[0.18]"
                />
              </div>
            </motion.div>

            {/* Password */}
            <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-300"
                >
                  Password
                </label>
                <Link
                  href="#"
                  className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.1] text-white placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/60 transition-all hover:border-white/[0.18]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </motion.div>

            {/* Remember me */}
            <motion.div
              variants={shouldReduceMotion ? {} : fadeInUp}
              className="flex items-center gap-2.5"
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={rememberMe}
                onClick={() => setRememberMe((v) => !v)}
                className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-all ${
                  rememberMe
                    ? "bg-indigo-500 border-indigo-500"
                    : "bg-white/[0.04] border-white/[0.12] hover:border-white/[0.25]"
                }`}
              >
                {rememberMe && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
              </button>
              <span className="text-sm text-slate-400">Remember me for 30 days</span>
            </motion.div>

            {/* Error message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                {error}
              </motion.div>
            )}

            {/* Submit */}
            <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
              <motion.button
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.02, y: shouldReduceMotion ? 0 : -1 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:from-indigo-400 hover:to-purple-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
              >
                {loading ? (
                  <>
                    <svg
                      className="w-4 h-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </motion.div>
          </motion.form>

          {/* Sign up link */}
          <motion.p
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-center text-sm text-slate-500 mt-6"
          >
            Don&apos;t have an account?{" "}
            <Link
              href="#"
              className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              Start your free trial
            </Link>
          </motion.p>

          {/* Trust badges */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            animate="visible"
            className="mt-10 pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-4"
          >
            {[
              { icon: "🔒", text: "SOC 2 Type II" },
              { icon: "🛡️", text: "GDPR Compliant" },
              { icon: "⚡", text: "99.9% Uptime" },
            ].map((badge) => (
              <div
                key={badge.text}
                className="flex items-center gap-1.5 text-xs text-slate-600"
              >
                <span>{badge.icon}</span>
                <span>{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}