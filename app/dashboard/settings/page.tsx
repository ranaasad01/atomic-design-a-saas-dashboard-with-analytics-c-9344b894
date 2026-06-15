"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { User, Bell, Lock, Palette, Globe, Shield, Save, Camera, Mail, Phone, Building, Check, AlertCircle, Eye, EyeOff, Moon, Sun, Monitor, Trash2, Download, ArrowRight, Sparkles, Activity } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { APP_NAME } from "@/lib/data";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ToggleProps {
  enabled: boolean;
  onChange: (val: boolean) => void;
  label?: string;
}

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

interface TabItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function Toggle({ enabled, onChange }: ToggleProps) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#16162A] ${
        enabled ? "bg-indigo-600" : "bg-white/10"
      }`}
    >
      <motion.span
        layout={!shouldReduceMotion}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-md ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

function SectionCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-[#16162A] border border-white/[0.07] rounded-2xl overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeader({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 px-6 py-5 border-b border-white/[0.06]">
      <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon className="w-4.5 h-4.5 text-indigo-400" size={18} />
      </div>
      <div>
        <h2 className="text-base font-semibold text-white">{title}</h2>
        <p className="text-sm text-slate-500 mt-0.5">{description}</p>
      </div>
    </div>
  );
}

function InputField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  hint,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-300">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/40 transition-all"
      />
      {hint && <p className="text-xs text-slate-600">{hint}</p>}
    </div>
  );
}

function SaveButton({
  onClick,
  saved,
}: {
  onClick: () => void;
  saved: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: shouldReduceMotion ? 1 : 1.02 }}
      whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
      className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
        saved
          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
          : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
      }`}
    >
      {saved ? (
        <>
          <Check size={15} />
          Saved!
        </>
      ) : (
        <>
          <Save size={15} />
          Save Changes
        </>
      )}
    </motion.button>
  );
}

// ─── Tab Sections ─────────────────────────────────────────────────────────────

function ProfileSection() {
  const shouldReduceMotion = useReducedMotion();
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState("Jordan Rivera");
  const [email, setEmail] = useState("jordan@acmecorp.io");
  const [phone, setPhone] = useState("+1 (415) 555-0192");
  const [company, setCompany] = useState("Acme Corp");
  const [role, setRole] = useState("Head of Growth");
  const [bio, setBio] = useState(
    "Building data-driven products that scale. Passionate about analytics, growth loops, and great UX."
  );
  const [website, setWebsite] = useState("https://acmecorp.io");

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Avatar */}
      <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
        <SectionCard>
          <SectionHeader
            icon={User}
            title="Profile Information"
            description="Update your personal details and public profile."
          />
          <div className="p-6 space-y-6">
            {/* Avatar row */}
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-indigo-500/30">
                  JR
                </div>
                <motion.button
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-lg bg-indigo-600 border-2 border-[#16162A] flex items-center justify-center hover:bg-indigo-500 transition-colors"
                >
                  <Camera size={12} className="text-white" />
                </motion.button>
              </div>
              <div>
                <p className="text-sm font-medium text-white">{name || "Your Name"}</p>
                <p className="text-xs text-slate-500 mt-0.5">{role || "Your Role"}</p>
                <button className="mt-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                  Upload new photo
                </button>
              </div>
            </div>

            {/* Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Full Name"
                value={name}
                onChange={setName}
                placeholder="Jordan Rivera"
              />
              <InputField
                label="Email Address"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="you@company.com"
              />
              <InputField
                label="Phone Number"
                type="tel"
                value={phone}
                onChange={setPhone}
                placeholder="+1 (555) 000-0000"
              />
              <InputField
                label="Company"
                value={company}
                onChange={setCompany}
                placeholder="Acme Corp"
              />
              <InputField
                label="Job Title"
                value={role}
                onChange={setRole}
                placeholder="Head of Growth"
              />
              <InputField
                label="Website"
                value={website}
                onChange={setWebsite}
                placeholder="https://yoursite.com"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-300">Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                placeholder="Tell us a bit about yourself..."
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/40 transition-all resize-none"
              />
              <p className="text-xs text-slate-600">{bio.length}/200 characters</p>
            </div>

            <div className="flex justify-end">
              <SaveButton onClick={handleSave} saved={saved} />
            </div>
          </div>
        </SectionCard>
      </motion.div>

      {/* Danger zone */}
      <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
        <SectionCard>
          <SectionHeader
            icon={AlertCircle}
            title="Danger Zone"
            description="Irreversible actions for your account."
          />
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-red-500/5 border border-red-500/15">
              <div>
                <p className="text-sm font-medium text-red-400">Export Account Data</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Download a full archive of your data in JSON format.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-slate-300 hover:text-white hover:border-white/20 transition-all"
              >
                <Download size={13} />
                Export
              </motion.button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-red-500/5 border border-red-500/15">
              <div>
                <p className="text-sm font-medium text-red-400">Delete Account</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Permanently delete your account and all associated data.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/25 text-xs font-medium text-red-400 hover:bg-red-500/20 transition-all"
              >
                <Trash2 size={13} />
                Delete
              </motion.button>
            </div>
          </div>
        </SectionCard>
      </motion.div>
    </motion.div>
  );
}

function NotificationsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [saved, setSaved] = useState(false);

  const [emailNotifs, setEmailNotifs] = useState<NotificationSetting[]>([
    {
      id: "revenue",
      label: "Revenue Milestones",
      description: "Get notified when you hit MRR milestones.",
      enabled: true,
    },
    {
      id: "churn",
      label: "Churn Alerts",
      description: "Immediate alerts when users cancel their subscription.",
      enabled: true,
    },
    {
      id: "new_user",
      label: "New User Signups",
      description: "Daily digest of new user registrations.",
      enabled: false,
    },
    {
      id: "weekly",
      label: "Weekly Summary",
      description: "A weekly email with key metrics and trends.",
      enabled: true,
    },
    {
      id: "billing",
      label: "Billing & Invoices",
      description: "Receipts and upcoming payment reminders.",
      enabled: true,
    },
  ]);

  const [pushNotifs, setPushNotifs] = useState<NotificationSetting[]>([
    {
      id: "push_revenue",
      label: "Real-time Revenue Events",
      description: "Push notifications for every new payment.",
      enabled: false,
    },
    {
      id: "push_errors",
      label: "System Errors",
      description: "Instant alerts for API errors or downtime.",
      enabled: true,
    },
    {
      id: "push_reports",
      label: "Report Ready",
      description: "Notify when a scheduled report is generated.",
      enabled: true,
    },
  ]);

  const toggleEmail = (id: string) => {
    setEmailNotifs((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n))
    );
  };

  const togglePush = (id: string) => {
    setPushNotifs((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n))
    );
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
        <SectionCard>
          <SectionHeader
            icon={Mail}
            title="Email Notifications"
            description="Choose which events trigger an email to your inbox."
          />
          <div className="divide-y divide-white/[0.05]">
            {emailNotifs.map((notif) => (
              <div
                key={notif.id}
                className="flex items-center justify-between px-6 py-4"
              >
                <div>
                  <p className="text-sm font-medium text-white">{notif.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{notif.description}</p>
                </div>
                <Toggle
                  enabled={notif.enabled}
                  onChange={() => toggleEmail(notif.id)}
                />
              </div>
            ))}
          </div>
        </SectionCard>
      </motion.div>

      <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
        <SectionCard>
          <SectionHeader
            icon={Bell}
            title="Push Notifications"
            description="In-app and browser push notification preferences."
          />
          <div className="divide-y divide-white/[0.05]">
            {pushNotifs.map((notif) => (
              <div
                key={notif.id}
                className="flex items-center justify-between px-6 py-4"
              >
                <div>
                  <p className="text-sm font-medium text-white">{notif.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{notif.description}</p>
                </div>
                <Toggle
                  enabled={notif.enabled}
                  onChange={() => togglePush(notif.id)}
                />
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t border-white/[0.06] flex justify-end">
            <SaveButton onClick={handleSave} saved={saved} />
          </div>
        </SectionCard>
      </motion.div>
    </motion.div>
  );
}

function AppearanceSection() {
  const shouldReduceMotion = useReducedMotion();
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark");
  const [accentColor, setAccentColor] = useState("indigo");
  const [density, setDensity] = useState<"compact" | "default" | "comfortable">(
    "default"
  );
  const [animations, setAnimations] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const themes = [
    { id: "dark", label: "Dark", icon: Moon, desc: "Easy on the eyes" },
    { id: "light", label: "Light", icon: Sun, desc: "Clean and bright" },
    { id: "system", label: "System", icon: Monitor, desc: "Follows OS setting" },
  ] as const;

  const accents = [
    { id: "indigo", label: "Indigo", color: "#6366F1" },
    { id: "purple", label: "Purple", color: "#8B5CF6" },
    { id: "cyan", label: "Cyan", color: "#22D3EE" },
    { id: "emerald", label: "Emerald", color: "#10B981" },
    { id: "rose", label: "Rose", color: "#F43F5E" },
    { id: "amber", label: "Amber", color: "#F59E0B" },
  ];

  const densities = [
    { id: "compact", label: "Compact", desc: "More data, less space" },
    { id: "default", label: "Default", desc: "Balanced layout" },
    { id: "comfortable", label: "Comfortable", desc: "Spacious and relaxed" },
  ] as const;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Theme */}
      <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
        <SectionCard>
          <SectionHeader
            icon={Palette}
            title="Theme"
            description="Choose how Pulse Analytics looks to you."
          />
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-3 gap-3">
              {themes.map(({ id, label, icon: Icon, desc }) => (
                <motion.button
                  key={id}
                  onClick={() => setTheme(id)}
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                    theme === id
                      ? "border-indigo-500/60 bg-indigo-500/10 text-indigo-300"
                      : "border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/15 hover:text-slate-300"
                  }`}
                >
                  {theme === id && (
                    <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center">
                      <Check size={9} className="text-white" />
                    </span>
                  )}
                  <Icon size={20} />
                  <span className="text-sm font-medium">{label}</span>
                  <span className="text-xs text-slate-600">{desc}</span>
                </motion.button>
              ))}
            </div>

            {/* Accent color */}
            <div>
              <p className="text-sm font-medium text-slate-300 mb-3">Accent Color</p>
              <div className="flex items-center gap-2.5 flex-wrap">
                {accents.map(({ id, label, color }) => (
                  <motion.button
                    key={id}
                    onClick={() => setAccentColor(id)}
                    whileHover={{ scale: shouldReduceMotion ? 1 : 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    title={label}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      accentColor === id
                        ? "border-white scale-110"
                        : "border-transparent hover:border-white/40"
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    {accentColor === id && (
                      <Check size={12} className="text-white mx-auto" />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Density */}
            <div>
              <p className="text-sm font-medium text-slate-300 mb-3">
                Interface Density
              </p>
              <div className="grid grid-cols-3 gap-3">
                {densities.map(({ id, label, desc }) => (
                  <motion.button
                    key={id}
                    onClick={() => setDensity(id)}
                    whileHover={{ scale: shouldReduceMotion ? 1 : 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex flex-col gap-1 p-3 rounded-xl border text-left transition-all ${
                      density === id
                        ? "border-indigo-500/60 bg-indigo-500/10"
                        : "border-white/[0.07] bg-white/[0.02] hover:border-white/15"
                    }`}
                  >
                    <span
                      className={`text-sm font-medium ${
                        density === id ? "text-indigo-300" : "text-slate-300"
                      }`}
                    >
                      {label}
                    </span>
                    <span className="text-xs text-slate-600">{desc}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="space-y-4 pt-2 border-t border-white/[0.06]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">Animations</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Enable motion and transitions throughout the UI.
                  </p>
                </div>
                <Toggle enabled={animations} onChange={setAnimations} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">
                    Collapsed Sidebar by Default
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Start with the sidebar minimized on load.
                  </p>
                </div>
                <Toggle
                  enabled={sidebarCollapsed}
                  onChange={setSidebarCollapsed}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <SaveButton onClick={handleSave} saved={saved} />
            </div>
          </div>
        </SectionCard>
      </motion.div>
    </motion.div>
  );
}

function SecuritySection() {
  const shouldReduceMotion = useReducedMotion();
  const [saved, setSaved] = useState(false);
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  const [sessionAlerts, setSessionAlerts] = useState(true);

  const sessions = [
    {
      id: "s1",
      device: "MacBook Pro 16"",
      location: "San Francisco, CA",
      browser: "Chrome 124",
      lastActive: "Active now",
      current: true,
    },
    {
      id: "s2",
      device: "iPhone 15 Pro",
      location: "San Francisco, CA",
      browser: "Safari Mobile",
      lastActive: "2 hours ago",
      current: false,
    },
    {
      id: "s3",
      device: "Windows PC",
      location: "New York, NY",
      browser: "Firefox 125",
      lastActive: "3 days ago",
      current: false,
    },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const strength =
    newPw.length === 0
      ? 0
      : newPw.length < 6
      ? 1
      : newPw.length < 10
      ? 2
      : newPw.length < 14
      ? 3
      : 4;

  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColors = [
    "",
    "bg-red-500",
    "bg-amber-500",
    "bg-yellow-400",
    "bg-emerald-500",
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Password */}
      <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
        <SectionCard>
          <SectionHeader
            icon={Lock}
            title="Change Password"
            description="Use a strong, unique password to protect your account."
          />
          <div className="p-6 space-y-4">
            {/* Current password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-300">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showCurrent ? "text" : "password"}
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 pr-10 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/40 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* New password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-300">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 pr-10 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/40 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {newPw.length > 0 && (
                <div className="space-y-1.5 mt-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          i <= strength ? strengthColors[strength] : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500">
                    Strength:{" "}
                    <span
                      className={
                        strength >= 3 ? "text-emerald-400" : "text-amber-400"
                      }
                    >
                      {strengthLabels[strength] ?? ""}
                    </span>
                  </p>
                </div>
              )}
            </div>

            {/* Confirm */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-300">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPw}
                onChange={(e) => setConfirmPw(e.target.value)}
                placeholder="••••••••"
                className={`w-full bg-white/[0.04] border rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 transition-all ${
                  confirmPw.length > 0 && confirmPw !== newPw
                    ? "border-red-500/40 focus:border-red-500/40"
                    : "border-white/[0.08] focus:border-indigo-500/40"
                }`}
              />
              {confirmPw.length > 0 && confirmPw !== newPw && (
                <p className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle size={11} /> Passwords do not match.
                </p>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <SaveButton onClick={handleSave} saved={saved} />
            </div>
          </div>
        </SectionCard>
      </motion.div>

      {/* 2FA */}
      <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
        <SectionCard>
          <SectionHeader
            icon={Shield}
            title="Two-Factor Authentication"
            description="Add an extra layer of security to your account."
          />
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    twoFactor
                      ? "bg-emerald-500/15 border border-emerald-500/25"
                      : "bg-white/[0.04] border border-white/[0.08]"
                  }`}
                >
                  <Shield
                    size={16}
                    className={twoFactor ? "text-emerald-400" : "text-slate-500"}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    Authenticator App
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {twoFactor
                      ? "2FA is active — your account is protected."
                      : "Enable 2FA for stronger account security."}
                  </p>
                </div>
              </div>
              <Toggle enabled={twoFactor} onChange={setTwoFactor} />
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <div>
                <p className="text-sm font-medium text-white">
                  New Login Alerts
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Email me when a new device signs in to my account.
                </p>
              </div>
              <Toggle enabled={sessionAlerts} onChange={setSessionAlerts} />
            </div>
          </div>
        </SectionCard>
      </motion.div>

      {/* Active sessions */}
      <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
        <SectionCard>
          <SectionHeader
            icon={Globe}
            title="Active Sessions"
            description="Manage devices currently signed in to your account."
          />
          <div className="divide-y divide-white/[0.05]">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between px-6 py-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center">
                    <Monitor size={15} className="text-slate-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-white">
                        {session.device}
                      </p>
                      {session.current && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {session.browser} · {session.location} ·{" "}
                      {session.lastActive}
                    </p>
                  </div>
                </div>
                {!session.current && (
                  <motion.button
                    whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-xs text-red-400 hover:text-red-300 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-500/10"
                  >
                    Revoke
                  </motion.button>
                )}
              </div>
            ))}
          </div>
        </SectionCard>
      </motion.div>
    </motion.div>
  );
}

function IntegrationsSection() {
  const shouldReduceMotion = useReducedMotion();

  const integrations = [
    {
      id: "slack",
      name: "Slack",
      description: "Send revenue and churn alerts to your Slack workspace.",
      connected: true,
      connectedAs: "#growth-alerts",
      color: "#4A154B",
      icon: "💬",
    },
    {
      id: "stripe",
      name: "Stripe",
      description: "Sync payment data and subscription events automatically.",
      connected: true,
      connectedAs: "acmecorp@stripe.com",
      color: "#635BFF",
      icon: "💳",
    },
    {
      id: "hubspot",
      name: "HubSpot",
      description: "Push user and deal data to your CRM pipeline.",
      connected: false,
      connectedAs: "",
      color: "#FF7A59",
      icon: "🔗",
    },
    {
      id: "segment",
      name: "Segment",
      description: "Stream analytics events to your data warehouse.",
      connected: false,
      connectedAs: "",
      color: "#52BD94",
      icon: "📊",
    },
    {
      id: "intercom",
      name: "Intercom",
      description: "Trigger in-app messages based on user behavior.",
      connected: true,
      connectedAs: "workspace: acme-prod",
      color: "#1F8DED",
      icon: "💬",
    },
    {
      id: "zapier",
      name: "Zapier",
      description: "Connect Pulse to 5,000+ apps with no-code automations.",
      connected: false,
      connectedAs: "",
      color: "#FF4A00",
      icon: "⚡",
    },
  ];

  const [states, setStates] = useState<Record<string, boolean>>(
    Object.fromEntries(integrations.map((i) => [i.id, i.connected]))
  );

  const toggle = (id: string) =>
    setStates((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={shouldReduceMotion ? {} : fadeInUp}>
        <SectionCard>
          <SectionHeader
            icon={Globe}
            title="Integrations"
            description="Connect Pulse Analytics to your existing tools and workflows."
          />
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {integrations.map((integration) => {
              const isConnected = states[integration.id] ?? false;
              return (
                <motion.div
                  key={integration.id}
                  variants={shouldReduceMotion ? {} : scaleIn}
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.01 }}
                  className="flex flex-col gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.07] hover:border-white/[0.12] transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                        style={{ backgroundColor: integration.color + "22" }}
                      >
                        {integration.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {integration.name}
                        </p>
                        {isConnected && integration.connectedAs && (
                          <p className="text-xs text-emerald-400 mt-0.5">
                            {integration.connectedAs}
                          </p>
                        )}
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        isConnected
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
                          : "bg-white/[0.05] text-slate-500 border border-white/[0.08]"
                      }`}
                    >
                      {isConnected ? "Connected" : "Not connected"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {integration.description}
                  </p>
                  <motion.button
                    onClick={() => toggle(integration.id)}
                    whileHover={{ scale: shouldReduceMotion ? 1 : 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex items-center justify-center gap-1.5 w-full py-2 rounded-lg text-xs font-medium transition-all ${
                      isConnected
                        ? "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20"
                        : "bg-indigo-600/80 text-white hover:bg-indigo-500 border border-indigo-500/30"
                    }`}
                  >
                    {isConnected ? (
                      <>
                        <Trash2 size={12} /> Disconnect
                      </>
                    ) : (
                      <>
                        <ArrowRight size={12} /> Connect
                      </>
                    )}
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </SectionCard>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
const TABS: TabItem[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "security", label: "Security", icon: Lock },
  { id: "integrations", label: "Integrations", icon: Globe },
];

export default function SettingsPage() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState("profile");

  const renderTab = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileSection />;
      case "notifications":
        return <NotificationsSection />;
      case "appearance":
        return <AppearanceSection />;
      case "security":
        return <SecuritySection />;
      case "integrations":
        return <IntegrationsSection />;
      default:
        return <ProfileSection />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F1A]">
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/6 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page header */}
        <motion.div
          variants={shouldReduceMotion ? {} : fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <div className="flex items-center gap-2 text-xs text-slate-600 mb-3">
            <Activity size={12} className="text-indigo-500" />
            <span>{APP_NAME}</span>
            <span>/</span>
            <span className="text-slate-400">Settings</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Account Settings
          </h1>
          <p className="text-slate-500 mt-1.5 text-sm">
            Manage your profile, preferences, security, and integrations.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar tabs */}