import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, Command, ArrowRight, Sparkles, FileText, Bus, CreditCard, Calendar } from "lucide-react";
import { modules } from "../moduleList";

export default function GlobalSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Listen for Ctrl+K or Cmd+K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open trigger handled outside or we toggle state
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickActions = [
    { title: "Ask AI Assistant", path: "/dashboard/ai-features/chat", icon: Sparkles, category: "AI Features" },
    { title: "View Grade Cards & CGPA", path: "/dashboard/examination", icon: FileText, category: "Examination" },
    { title: "Pay Semester Tuition Fee", path: "/dashboard/fees", icon: CreditCard, category: "Fees" },
    { title: "Live Campus Bus Tracking", path: "/dashboard/transport", icon: Bus, category: "Transport" },
    { title: "Upcoming Campus Events", path: "/dashboard/events", icon: Calendar, category: "Events" }
  ];

  const filteredModules = modules.filter(
    (m) =>
      m.label.toLowerCase().includes(query.toLowerCase()) ||
      m.key.toLowerCase().includes(query.toLowerCase()) ||
      m.subTypes.some((st) => st.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredActions = quickActions.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (path) => {
    navigate(path);
    onClose();
    setQuery("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-150">
      <div 
        className="w-full max-w-2xl glass-card rounded-2xl shadow-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search modules, fees, grades..."
            className="w-full bg-transparent border-none text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none text-base"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Section */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4">
          {/* Quick Actions */}
          {filteredActions.length > 0 && (
            <div>
              <div className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Quick Actions & Shortcuts
              </div>
              <div className="space-y-1">
                {filteredActions.map((act, idx) => {
                  const Icon = act.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(act.path)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/40 text-left group transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {act.title}
                          </div>
                          <div className="text-[10px] text-slate-400">{act.category}</div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-blue-600 transition-all" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Campus Modules */}
          {filteredModules.length > 0 && (
            <div>
              <div className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Campus Modules ({filteredModules.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {filteredModules.map((m) => (
                  <button
                    key={m.key}
                    onClick={() => handleSelect(`/dashboard/${m.key}`)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left group transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                  >
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      {m.label}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      /dashboard/{m.key}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredActions.length === 0 && filteredModules.length === 0 && (
            <div className="py-8 text-center text-slate-400 text-xs">
              No matching modules or actions found for "{query}".
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <Command className="w-3.5 h-3.5" /> Navigate with keyboard
          </div>
          <div>Press ESC to exit</div>
        </div>
      </div>
    </div>
  );
}
