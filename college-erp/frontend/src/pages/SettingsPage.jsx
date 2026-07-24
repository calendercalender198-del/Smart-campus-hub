import React, { useState } from "react";
import { Settings, Moon, Sun, Globe, Bell, Shield, User, Lock, Save, Sparkles, Check } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import Button from "../components/Button";

export default function SettingsPage() {
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("appearance");
  const [language, setLanguage] = useState("en");
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-2xl border border-indigo-500/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold backdrop-blur-md mb-2 text-indigo-300">
              <Settings className="w-3.5 h-3.5" /> Platform Preferences
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">System & Account Settings</h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Customize appearance themes, language preferences, notification triggers, and security parameters.
            </p>
          </div>

          <Button
            variant="gradient"
            size="md"
            icon={isSaved ? Check : Save}
            onClick={handleSave}
            className="w-full sm:w-auto"
          >
            {isSaved ? "Settings Saved!" : "Save Changes"}
          </Button>
        </div>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto">
        {[
          { id: "appearance", label: "Appearance & Theme", icon: Sun },
          { id: "language", label: "Language (i18n)", icon: Globe },
          { id: "notifications", label: "Notifications", icon: Bell },
          { id: "security", label: "Security & Privacy", icon: Shield },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all flex-shrink-0 ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
        {/* Appearance Tab */}
        {activeTab === "appearance" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Theme Preference</h3>
              <p className="text-xs text-slate-500 mt-0.5">Select your preferred color theme mode across the Smart Campus Hub.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              <div
                onClick={() => isDark && toggleTheme()}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                  !isDark
                    ? "border-blue-500 bg-blue-500/10 text-slate-900 dark:text-white"
                    : "border-slate-800 bg-slate-900/50 text-slate-400"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Sun className="w-6 h-6 text-amber-500" />
                  <div>
                    <div className="text-xs font-bold">Light Mode</div>
                    <div className="text-[11px] text-slate-500">Clean white aesthetic</div>
                  </div>
                </div>
                {!isDark && <Check className="w-5 h-5 text-blue-500" />}
              </div>

              <div
                onClick={() => !isDark && toggleTheme()}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                  isDark
                    ? "border-blue-500 bg-blue-500/10 text-slate-900 dark:text-white"
                    : "border-slate-800 bg-slate-900/50 text-slate-400"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Moon className="w-6 h-6 text-indigo-400" />
                  <div>
                    <div className="text-xs font-bold">Dark Glass Mode</div>
                    <div className="text-[11px] text-slate-500">Sleek dark glassmorphism</div>
                  </div>
                </div>
                {isDark && <Check className="w-5 h-5 text-blue-500" />}
              </div>
            </div>
          </div>
        )}

        {/* Language Tab */}
        {activeTab === "language" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Language & Regional Format</h3>
              <p className="text-xs text-slate-500 mt-0.5">Choose your preferred system language.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl">
              {[
                { code: "en", label: "English", desc: "Default System Language" },
                { code: "ta", label: "Tamil (தமிழ்)", desc: "Regional Regional Language" },
                { code: "hi", label: "Hindi (हिन्दी)", desc: "National Language" },
              ].map((lang) => (
                <div
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    language === lang.code
                      ? "border-blue-500 bg-blue-500/10 text-slate-900 dark:text-white"
                      : "border-slate-200 dark:border-slate-800 text-slate-500"
                  }`}
                >
                  <div className="text-sm font-bold">{lang.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{lang.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === "notifications" && (
          <div className="space-y-6 max-w-xl">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Notification Channels</h3>
              <p className="text-xs text-slate-500 mt-0.5">Control how and when you receive campus notifications.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Email Digest & Circulars</div>
                  <div className="text-[11px] text-slate-500">Receive exam schedules and fee receipts</div>
                </div>
                <input
                  type="checkbox"
                  checked={emailNotifs}
                  onChange={(e) => setEmailNotifs(e.target.checked)}
                  className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Real-time Push Alerts</div>
                  <div className="text-[11px] text-slate-500">Instant Socket.IO popups for attendance & placements</div>
                </div>
                <input
                  type="checkbox"
                  checked={pushNotifs}
                  onChange={(e) => setPushNotifs(e.target.checked)}
                  className="w-5 h-5 accent-blue-600 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === "security" && (
          <div className="space-y-6 max-w-md">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Security & Password</h3>
              <p className="text-xs text-slate-500 mt-0.5">Update account password and active session settings.</p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Current Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 rounded-xl glass-input text-slate-900 dark:text-white" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">New Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 rounded-xl glass-input text-slate-900 dark:text-white" />
              </div>
              <Button variant="gradient" size="sm" onClick={handleSave}>
                Update Security Credentials
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
