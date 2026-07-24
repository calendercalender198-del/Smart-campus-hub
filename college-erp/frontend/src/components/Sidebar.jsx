import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { 
  Bus, Calendar, Trophy, AlertCircle, CreditCard, FileText, Bot, 
  Bell, MessageSquare, Users, BarChart3, ChevronLeft, ChevronRight,
  LayoutDashboard, Sparkles, GraduationCap, CheckSquare, Home, BookOpen,
  Briefcase, FileCheck, UserCheck, User
} from "lucide-react";
import { modules } from "../moduleList";
import { useAuth } from "../context/AuthContext";

const ICON_MAP = {
  transport: Bus,
  events: Calendar,
  clubs: Trophy,
  complaints: AlertCircle,
  fees: CreditCard,
  examination: FileText,
  "ai-features": Bot,
  notifications: Bell,
  communication: MessageSquare,
  "parent-portal": Users,
  analytics: BarChart3,
  academics: GraduationCap,
  attendance: CheckSquare,
  hostel: Home,
  library: BookOpen,
  placement: Briefcase,
  admission: FileCheck,
  "faculty-staff": UserCheck,
};

export default function Sidebar({ isCollapsed, onToggleCollapse, isMobileOpen, onCloseMobile }) {
  const { user } = useAuth();

  const getIcon = (key) => {
    const Icon = ICON_MAP[key] || LayoutDashboard;
    return <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />;
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-40
        glass-panel border-r border-slate-200/80 dark:border-slate-800/80
        flex flex-col transition-all duration-300 ease-in-out
        ${isCollapsed ? "w-20" : "w-64"}
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)]
      `}>
        {/* Collapse Toggle Button (Desktop Only) */}
        <button
          onClick={onToggleCollapse}
          className="hidden lg:flex absolute -right-3.5 top-5 w-7 h-7 rounded-full glass-card items-center justify-center text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 shadow-md transition-all hover:scale-110 z-50 border border-slate-200 dark:border-slate-700"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {/* Main Dashboard & Core Links */}
          <div>
            {!isCollapsed && (
              <div className="px-3 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase mb-2">
                Overview & AI
              </div>
            )}
            <div className="space-y-1">
              <NavLink
                to="/dashboard"
                end
                onClick={onCloseMobile}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative
                  ${isActive 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25 font-bold" 
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                  }
                `}
              >
                <LayoutDashboard className="w-4 h-4 flex-shrink-0" />
                {!isCollapsed && <span>Dashboard Overview</span>}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1 glass-card text-xs font-semibold rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
                    Dashboard Overview
                  </div>
                )}
              </NavLink>

              <NavLink
                to="/dashboard/ai-features/chat"
                onClick={onCloseMobile}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative
                  ${isActive 
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25 font-bold" 
                    : "text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/30"
                  }
                `}
              >
                <Sparkles className="w-4 h-4 flex-shrink-0 animate-spin-slow" />
                {!isCollapsed && (
                  <div className="flex items-center justify-between w-full">
                    <span>AI Copilot</span>
                    <span className="text-[9px] bg-purple-500/20 text-purple-600 dark:text-purple-300 px-1.5 py-0.5 rounded-full font-extrabold">AI</span>
                  </div>
                )}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1 glass-card text-xs font-semibold rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
                    AI Campus Copilot
                  </div>
                )}
              </NavLink>
            </div>
          </div>

          {/* Core Portals Section */}
          <div>
            {!isCollapsed && (
              <div className="px-3 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase mb-2">
                Core Portals
              </div>
            )}
            <div className="space-y-1 text-xs">
              {[
                { path: "/dashboard/academics", label: "Academics & Schedule", icon: GraduationCap },
                { path: "/dashboard/attendance", label: "Attendance Tracker", icon: CheckSquare },
                { path: "/dashboard/placement", label: "Placement Cell", icon: Briefcase },
                { path: "/dashboard/library", label: "Library Catalog", icon: BookOpen },
                { path: "/dashboard/hostel", label: "Hostel & Mess", icon: Home },
                { path: "/dashboard/admission", label: "Admission Portal", icon: FileCheck },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onCloseMobile}
                    className={({ isActive }) => `
                      flex items-center gap-3 px-3 py-2 rounded-xl font-semibold transition-all group relative
                      ${isActive 
                        ? "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 font-bold" 
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                      }
                    `}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                    {isCollapsed && (
                      <div className="absolute left-full ml-3 px-2.5 py-1 glass-card text-xs font-semibold rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
                        {item.label}
                      </div>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>

          {/* All Campus Modules */}
          <div>
            {!isCollapsed && (
              <div className="px-3 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase mb-2">
                Campus Operations
              </div>
            )}
            <div className="space-y-1">
              {modules.map((m) => (
                <NavLink
                  key={m.key}
                  to={`/dashboard/${m.key}`}
                  onClick={onCloseMobile}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all group relative
                    ${isActive 
                      ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/50 font-bold" 
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                    }
                  `}
                >
                  <div className="flex-shrink-0">{getIcon(m.key)}</div>
                  {!isCollapsed && <span className="truncate">{m.label.replace(/^.\s*/, '')}</span>}
                  {isCollapsed && (
                    <div className="absolute left-full ml-3 px-2.5 py-1 glass-card text-xs font-semibold rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
                      {m.label.replace(/^.\s*/, '')}
                    </div>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        </div>

        {/* Footer User Info Card */}
        <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80">
          <NavLink 
            to="/dashboard/profile"
            onClick={onCloseMobile}
            className={`flex items-center gap-3 p-2 rounded-xl bg-slate-100/60 dark:bg-slate-800/40 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors ${isCollapsed ? "justify-center" : ""}`}
          >
            <div className="relative flex-shrink-0">
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"}
                alt="User Avatar"
                className="w-8 h-8 rounded-lg object-cover ring-2 ring-blue-500/20"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                  {user?.name || "Alex Rivera"}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {user?.department || "Computer Science"}
                </div>
              </div>
            )}
          </NavLink>
        </div>
      </aside>
    </>
  );
}

