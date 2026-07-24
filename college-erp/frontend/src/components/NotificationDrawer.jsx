import React, { useState } from "react";
import { X, Bell, CheckCircle2, AlertTriangle, Info, Calendar } from "lucide-react";

const INITIAL_NOTIFS = [
  {
    id: 1,
    title: "Mid-Term Examination Schedule Published",
    message: "The B.Tech 6th Semester examination schedule has been released. Check Hall Ticket section.",
    type: "academic",
    time: "10 mins ago",
    read: false,
    icon: Calendar,
    color: "text-blue-500 bg-blue-500/10"
  },
  {
    id: 2,
    title: "Semester Fee Due Reminder",
    message: "Spring 2026 tuition fee installment due in 3 days. Pay online via UPI/Card to avoid late fee.",
    type: "fee",
    time: "2 hours ago",
    read: false,
    icon: AlertTriangle,
    color: "text-amber-500 bg-amber-500/10"
  },
  {
    id: 3,
    title: "Hackathon 2026 Registration Open",
    message: "Annual Innovation Hackathon registration starts today. Grand prize ₹1,50,000.",
    type: "event",
    time: "Yesterday",
    read: true,
    icon: CheckCircle2,
    color: "text-emerald-500 bg-emerald-500/10"
  },
  {
    id: 4,
    title: "AI Resume Review Completed",
    message: "Your resume score has updated to 92/100. Check Placement Portal for AI feedback.",
    type: "academic",
    time: "2 days ago",
    read: true,
    icon: Info,
    color: "text-purple-500 bg-purple-500/10"
  }
];

export default function NotificationDrawer({ isOpen, onClose }) {
  const [notifs, setNotifs] = useState(INITIAL_NOTIFS);
  const [filter, setFilter] = useState("all");

  if (!isOpen) return null;

  const markAllRead = () => {
    setNotifs(notifs.map((n) => ({ ...n, read: true })));
  };

  const clearNotif = (id) => {
    setNotifs(notifs.filter((n) => n.id !== id));
  };

  const filtered = notifs.filter((n) => (filter === "all" ? true : n.type === filter));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md glass-card border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Campus Alerts & Updates</h3>
                <p className="text-[11px] text-slate-400">Real-time notifications</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filter Pills */}
          <div className="px-4 py-2 bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
            <div className="flex gap-1">
              {["all", "academic", "fee", "event"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize transition-colors ${
                    filter === f
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <button
              onClick={markAllRead}
              className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              Mark read
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                No notifications in this category.
              </div>
            ) : (
              filtered.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className={`p-3.5 rounded-2xl glass-card relative group transition-all ${
                      !item.read ? "border-l-4 border-l-blue-500" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-xl flex-shrink-0 ${item.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                            {item.title}
                          </h4>
                          <span className="text-[10px] text-slate-400 ml-2 flex-shrink-0">{item.time}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                          {item.message}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => clearNotif(item.id)}
                      className="absolute top-2 right-2 p-1 rounded-full opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-500 transition-opacity"
                      title="Dismiss notification"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
