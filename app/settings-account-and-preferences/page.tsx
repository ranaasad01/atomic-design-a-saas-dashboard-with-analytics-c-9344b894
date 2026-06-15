"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { User, Mail, Lock, Bell, Shield, Palette, Globe, CreditCard, Trash2, Check, Eye, EyeOff, Upload, AlertTriangle, Smartphone, Monitor, Moon, Sun, ChevronRight, Save, X, Info, Activity } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { APP_NAME } from "@/lib/data";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Session {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
  icon: "desktop" | "mobile";
}

interface NotifSetting {
  id: string;
  label: string;
  description: string;
  email: boolean;
  push: boolean;
  sms: boolean;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const sessions: Session[] = [
  {
    id: "s1",
    device: "Chrome on macOS",
    location: "San Francisco, CA",
    lastActive: "Active now",
    current: true,
    icon: "desktop",
  },
  {
    id: "s2",
    device: "Safari on iPhone 15",
    location: "San Francisco, CA",
    lastActive: "2 hours ago",
    current: false,
    icon: "mobile",
  },
  {
    id: "s3",
    device: "Firefox on Windows 11",
    location: "New York, NY",
    lastActive: "3 days ago",
    current: false,
    icon: "desktop",
  },
];

const notifSettings: NotifSetting[] = [
  {
    id: "n1",
    label: "Revenue Milestones",
    description: "Get notified when you hit MRR targets",
    email: true,
    push: true,
    sms: false,
  },
  {
    id: "n2",
    label: "New Signups",
    description: "Alert when a new user creates an account",
    email: true,
    push: false,
    sms: false,
  },
  {
    id: "n3",
    label: "Churn Alerts",
    description: "Notify when a paying customer cancels",
    email: true,
    push: true,
    sms: true,
  },
  {
    id: "n4",
    label: "Weekly Digest",
    description: "Summary of key metrics every Monday",
    email: true,
    push: false,
    sms: false,
  },
  {
    id: "n5",
    label: "Security Events",
    description: "Login from new device or location",
    email: true,
    push: true,
    sms: true,
  },
  {
    id: "n6",
    label: "Team Activity",
    description: "When teammates make significant changes",
    email: false,
    push: false,
    sms: false,
  },
];

const timezones = [
  "America/Los_Angeles (UTC-8)",
  "America/New_York (UTC-5)",
  "Europe/London (UTC+0)",
  "Europe/Paris (UTC+1)",
  "Asia/Tokyo (UTC+9)",
  "Australia/Sydney (UTC+11)",
];

const languages = ["English (US)", "English (UK)", "Español", "Français", "Deutsch", "日本語"];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionCard({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      variants={shouldReduceMotion ? {} : fadeInUp}
      className="bg-[#16162A] border border-white/[0.07] rounded-2xl overflow-hidden"
    >
      <div className="px-6 py-5 border-b border-white/[0.06] flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Icon className="w-4.5 h-4.5 text-indigo-400" size={18} />
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">{title}</h2>
          <p className="text-sm text-slate-500 mt-0.5">{description}</p>
        </div>
      </div>
      <div className="px-6 py-6">{children}</div>
    </motion.div>
  );
}

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
        checked ? "bg-indigo-500" : "bg-white/10"
      }`}
    >
      <motion.span
        layout={!shouldReduceMotion}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
        className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm ${
          checked ? "translate-x-4.5" : "translate-x-0.5"
        }`}
        style={{ translateX: checked ? 18 : 2 }}
      />
    </button>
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
  const [showPw, setShowPw] = useState(false);
  const isPassword = type === "password";
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-300">{label}</label>
      <div className="relative">
        <input
          type={isPassword && showPw ? "text" : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? ""}
          className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/40 transition-all pr-10"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPw((p) => !p)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
      {hint && <p className="text-xs text-slate-600">{hint}</p>}
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-300">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/40 transition-all appearance-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-[#1E1E2E] text-white">
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function SaveButton({ label = "Save Changes" }: { label?: string }) {
  const [saved, setSaved] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <motion.button
      type="button"
      onClick={handleSave}
      whileHover={{ scale: shouldReduceMotion ? 1 : 1.02 }}
      whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
      className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
        saved
          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
          : "bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/25"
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
          {label}
        </>
      )}
    </motion.button>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const shouldReduceMotion = useReducedMotion();

  // Profile state
  const [firstName, setFirstName] = useState("Jordan");
  const [lastName, setLastName] = useState("Rivera");
  const [email, setEmail] = useState("jordan.rivera@acmecorp.io");
  const [role, setRole] = useState("Admin");
  const [bio, setBio] = useState(
    "Head of Growth at Acme Corp. Obsessed with data-driven decisions and SaaS metrics."
  );

  // Password state
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");

  // Preferences state
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark");
  const [timezone, setTimezone] = useState(timezones[0]);
  const [language, setLanguage] = useState(languages[0]);
  const [compactMode, setCompactMode] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  // Notifications state
  const [notifs, setNotifs] = useState<NotifSetting[]>(notifSettings);

  const toggleNotif = (id: string, channel: "email" | "push" | "sms") => {
    setNotifs((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, [channel]: !n[channel] } : n
      )
    );
  };

  // 2FA state
  const [twoFAEnabled, setTwoFAEnabled] = useState(true);

  // Sessions
  const [activeSessions, setActiveSessions] = useState<Session[]>(sessions);
  const revokeSession = (id: string) => {
    setActiveSessions((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0F0F1A] text-white">
      {/* Page header */}
      <div className="border-b border-white/[0.06] bg-[#0F0F1A]/80 backdrop-blur-sm sticky top-16 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <Activity size={12} className="text-indigo-400" />
              <span>{APP_NAME}</span>
              <ChevronRight size={12} />
              <span className="text-slate-400">Settings</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Account &amp; Preferences
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage your profile, security, notifications, and workspace preferences.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.div
          variants={shouldReduceMotion ? {} : staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8"
        >
          {/* ── Profile ── */}
          <SectionCard
            title="Profile Information"
            description="Update your name, email, and public profile details."
            icon={User}
          >
            {/* Avatar */}
            <div className="flex items-center gap-5 mb-7">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white shadow-lg shadow-indigo-500/30">
                  JR
                </div>
                <motion.button
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-lg bg-indigo-500 flex items-center justify-center shadow-md"
                >
                  <Upload size={11} className="text-white" />
                </motion.button>
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {firstName} {lastName}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{email}</p>
                <button className="text-xs text-indigo-400 hover:text-indigo-300 mt-1.5 transition-colors">
                  Change avatar
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <InputField
                label="First Name"
                value={firstName}
                onChange={setFirstName}
                placeholder="Jordan"
              />
              <InputField
                label="Last Name"
                value={lastName}
                onChange={setLastName}
                placeholder="Rivera"
              />
              <InputField
                label="Email Address"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="you@company.com"
                hint="Used for login and notifications."
              />
              <InputField
                label="Role / Title"
                value={role}
                onChange={setRole}
                placeholder="e.g. Head of Growth"
              />
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-300">Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/40 transition-all resize-none"
                />
                <p className="text-xs text-slate-600">
                  {bio.length}/160 characters
                </p>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <SaveButton label="Save Profile" />
            </div>
          </SectionCard>

          {/* ── Password ── */}
          <SectionCard
            title="Password & Authentication"
            description="Change your password and manage login security."
            icon={Lock}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <InputField
                  label="Current Password"
                  type="password"
                  value={currentPw}
                  onChange={setCurrentPw}
                  placeholder="Enter current password"
                />
              </div>
              <InputField
                label="New Password"
                type="password"
                value={newPw}
                onChange={setNewPw}
                placeholder="Min. 12 characters"
                hint="Use a mix of letters, numbers, and symbols."
              />
              <InputField
                label="Confirm New Password"
                type="password"
                value={confirmPw}
                onChange={setConfirmPw}
                placeholder="Repeat new password"
              />
            </div>

            {/* Password strength */}
            {newPw.length > 0 && (
              <motion.div
                variants={shouldReduceMotion ? {} : scaleIn}
                initial="hidden"
                animate="visible"
                className="mt-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]"
              >
                <p className="text-xs font-medium text-slate-400 mb-2">Password strength</p>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4].map((i) => {
                    const strength =
                      newPw.length < 6
                        ? 1
                        : newPw.length < 10
                        ? 2
                        : newPw.length < 14
                        ? 3
                        : 4;
                    return (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                          i <= strength
                            ? strength === 1
                              ? "bg-red-500"
                              : strength === 2
                              ? "bg-amber-500"
                              : strength === 3
                              ? "bg-yellow-400"
                              : "bg-emerald-500"
                            : "bg-white/10"
                        }`}
                      />
                    );
                  })}
                </div>
                <p className="text-xs text-slate-600 mt-1.5">
                  {newPw.length < 6
                    ? "Too short"
                    : newPw.length < 10
                    ? "Weak — add more characters"
                    : newPw.length < 14
                    ? "Moderate — try adding symbols"
                    : "Strong password ✓"}
                </p>
              </motion.div>
            )}

            <div className="flex justify-end mt-6">
              <SaveButton label="Update Password" />
            </div>
          </SectionCard>

          {/* ── Two-Factor Auth ── */}
          <SectionCard
            title="Two-Factor Authentication"
            description="Add an extra layer of security to your account."
            icon={Shield}
          >
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    twoFAEnabled
                      ? "bg-emerald-500/10 border border-emerald-500/20"
                      : "bg-white/[0.04] border border-white/[0.08]"
                  }`}
                >
                  <Shield
                    size={16}
                    className={twoFAEnabled ? "text-emerald-400" : "text-slate-500"}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    Authenticator App
                  </p>
                  <p className="text-xs text-slate-500">
                    {twoFAEnabled
                      ? "2FA is active — your account is protected."
                      : "Enable 2FA for stronger account security."}
                  </p>
                </div>
              </div>
              <Toggle checked={twoFAEnabled} onChange={setTwoFAEnabled} />
            </div>

            {twoFAEnabled && (
              <motion.div
                variants={shouldReduceMotion ? {} : fadeInUp}
                initial="hidden"
                animate="visible"
                className="mt-4 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/15 flex items-start gap-3"
              >
                <Check size={15} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-emerald-300/80 leading-relaxed">
                  Two-factor authentication is enabled. You&apos;ll be prompted for a
                  verification code each time you sign in from a new device.
                </p>
              </motion.div>
            )}

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Backup Codes", desc: "10 codes remaining", action: "View Codes" },
                { label: "Recovery Email", desc: "j***@acmecorp.io", action: "Update" },
                { label: "Trusted Devices", desc: "2 devices trusted", action: "Manage" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex flex-col gap-1"
                >
                  <p className="text-xs font-semibold text-slate-300">{item.label}</p>
                  <p className="text-xs text-slate-600">{item.desc}</p>
                  <button className="text-xs text-indigo-400 hover:text-indigo-300 mt-1 text-left transition-colors">
                    {item.action} →
                  </button>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* ── Active Sessions ── */}
          <SectionCard
            title="Active Sessions"
            description="Devices currently signed in to your account."
            icon={Monitor}
          >
            <div className="flex flex-col gap-3">
              {activeSessions.map((session) => (
                <motion.div
                  key={session.id}
                  layout={!shouldReduceMotion}
                  variants={shouldReduceMotion ? {} : scaleIn}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
                      {session.icon === "mobile" ? (
                        <Smartphone size={16} className="text-slate-400" />
                      ) : (
                        <Monitor size={16} className="text-slate-400" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-white">
                          {session.device}
                        </p>
                        {session.current && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">
                        {session.location} · {session.lastActive}
                      </p>
                    </div>
                  </div>
                  {!session.current && (
                    <motion.button
                      whileHover={{ scale: shouldReduceMotion ? 1 : 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => revokeSession(session.id)}
                      className="text-xs text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1 opacity-0 group-hover:opacity-100"
                    >
                      <X size={13} />
                      Revoke
                    </motion.button>
                  )}
                </motion.div>
              ))}
            </div>
            {activeSessions.length === 0 && (
              <p className="text-sm text-slate-600 text-center py-4">
                No other active sessions.
              </p>
            )}
          </SectionCard>

          {/* ── Notifications ── */}
          <SectionCard
            title="Notification Preferences"
            description="Choose how and when you want to be notified."
            icon={Bell}
          >
            {/* Channel header */}
            <div className="grid grid-cols-[1fr_auto_auto_auto] gap-x-6 items-center mb-3 px-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-600">
                Event
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-600 w-10 text-center">
                Email
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-600 w-10 text-center">
                Push
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-600 w-10 text-center">
                SMS
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {notifs.map((n) => (
                <motion.div
                  key={n.id}
                  whileHover={{
                    backgroundColor: shouldReduceMotion
                      ? undefined
                      : "rgba(255,255,255,0.025)",
                  }}
                  className="grid grid-cols-[1fr_auto_auto_auto] gap-x-6 items-center px-4 py-3.5 rounded-xl border border-white/[0.05] transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-200">{n.label}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{n.description}</p>
                  </div>
                  <div className="w-10 flex justify-center">
                    <Toggle
                      checked={n.email}
                      onChange={() => toggleNotif(n.id, "email")}
                    />
                  </div>
                  <div className="w-10 flex justify-center">
                    <Toggle
                      checked={n.push}
                      onChange={() => toggleNotif(n.id, "push")}
                    />
                  </div>
                  <div className="w-10 flex justify-center">
                    <Toggle
                      checked={n.sms}
                      onChange={() => toggleNotif(n.id, "sms")}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-end mt-6">
              <SaveButton label="Save Notifications" />
            </div>
          </SectionCard>

          {/* ── Appearance & Preferences ── */}
          <SectionCard
            title="Appearance & Preferences"
            description="Customize your workspace theme and regional settings."
            icon={Palette}
          >
            {/* Theme picker */}
            <div className="mb-6">
              <p className="text-sm font-medium text-slate-300 mb-3">Theme</p>
              <div className="flex gap-3">
                {(
                  [
                    { value: "dark", label: "Dark", icon: Moon },
                    { value: "light", label: "Light", icon: Sun },
                    { value: "system", label: "System", icon: Monitor },
                  ] as const
                ).map(({ value, label, icon: Icon }) => (
                  <motion.button
                    key={value}
                    type="button"
                    onClick={() => setTheme(value)}
                    whileHover={{ scale: shouldReduceMotion ? 1 : 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex-1 flex flex-col items-center gap-2 py-4 rounded-xl border transition-all text-sm font-medium ${
                      theme === value
                        ? "border-indigo-500/60 bg-indigo-500/10 text-indigo-300"
                        : "border-white/[0.07] bg-white/[0.03] text-slate-500 hover:border-white/[0.12] hover:text-slate-300"
                    }`}
                  >
                    <Icon size={18} />
                    {label}
                    {theme === value && (
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
              <SelectField
                label="Timezone"
                value={timezone}
                onChange={setTimezone}
                options={timezones}
              />
              <SelectField
                label="Language"
                value={language}
                onChange={setLanguage}
                options={languages}
              />
            </div>

            {/* Toggles */}
            <div className="flex flex-col gap-3">
              {[
                {
                  label: "Compact Mode",
                  desc: "Reduce spacing for denser data views",
                  value: compactMode,
                  set: setCompactMode,
                },
                {
                  label: "Interface Animations",
                  desc: "Enable motion effects and transitions",
                  value: animationsEnabled,
                  set: setAnimationsEnabled,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-200">{item.label}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                  </div>
                  <Toggle checked={item.value} onChange={item.set} />
                </div>
              ))}
            </div>

            <div className="flex justify-end mt-6">
              <SaveButton label="Save Preferences" />
            </div>
          </SectionCard>

          {/* ── Billing ── */}
          <SectionCard
            title="Billing & Plan"
            description="Manage your subscription and payment method."
            icon={CreditCard}
          >
            <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                  <Activity size={16} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Pro Plan</p>
                  <p className="text-xs text-slate-500">$49 / month · Renews Jan 15, 2025</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="text-xs font-semibold px-3.5 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white transition-colors"
              >
                Upgrade to Enterprise
              </motion.button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              {[
                { label: "Team Members", used: "4", limit: "10" },
                { label: "Data Retention", used: "12 mo", limit: "24 mo" },
                { label: "API Calls", used: "82k", limit: "500k" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {item.used}{" "}
                    <span className="text-slate-600 font-normal">/ {item.limit}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <CreditCard size={16} className="text-slate-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-slate-300">Visa ending in 4242</p>
                <p className="text-xs text-slate-600">Expires 08/2027</p>
              </div>
              <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                Update
              </button>
            </div>
          </SectionCard>

          {/* ── Danger Zone ── */}
          <motion.div
            variants={shouldReduceMotion ? {} : fadeInUp}
            className="bg-[#16162A] border border-red-500/20 rounded-2xl overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-red-500/10 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <AlertTriangle size={18} className="text-red-400" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">Danger Zone</h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Irreversible actions — proceed with caution.
                </p>
              </div>
            </div>
            <div className="px-6 py-6 flex flex-col gap-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <div>
                  <p className="text-sm font-medium text-slate-200">Export Account Data</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Download a full archive of your data in JSON format.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="text-xs font-semibold px-3.5 py-2 rounded-lg border border-white/[0.1] text-slate-300 hover:border-white/20 hover:text-white transition-all flex-shrink-0"
                >
                  Export Data
                </motion.button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <div>
                  <p className="text-sm font-medium text-slate-200">Pause Subscription</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Temporarily pause billing for up to 3 months.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="text-xs font-semibold px-3.5 py-2 rounded-lg border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition-all flex-shrink-0"
                >
                  Pause Plan
                </motion.button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-red-500/5 border border-red-500/15">
                <div>
                  <p className="text-sm font-medium text-red-300">Delete Account</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Permanently delete your account and all associated data. This cannot be undone.
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: shouldReduceMotion ? 1 : 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="text-xs font-semibold px-3.5 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all flex-shrink-0 flex items-center gap-1.5"
                >
                  <Trash2 size={13} />
                  Delete Account
                </motion.button>
              </div>

              <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/5 border border-amber-500/15">
                <Info size={13} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-amber-300/70 leading-relaxed">
                  Deleting your account will immediately cancel your subscription, remove all team
                  members, and permanently erase all analytics data. This action is irreversible.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}