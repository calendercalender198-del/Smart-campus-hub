import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { 
  Search, Bell, Sun, Moon, Sparkles, ChevronDown, User, LogOut, 
  Shield, BookOpen, UserCheck, Briefcase, Menu, Home, ChevronRight,
  Home as HomeIcon, BookMarked
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import GlobalSearchModal from "./GlobalSearchModal";
import NotificationDrawer from "./NotificationDrawer";

export default function Navbar({ onToggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);

  // Generate breadcrumb path
  const pathSegments = location.pathname.split("/").filter(Boolean);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <header className="sticky top-0 z-30 w-full glass-panel border-b border-slate-200/80 dark:border-slate-800/80 px-4 lg:px-6 py-2.5 flex items-center justify-between transition-colors">
        {/* Left Side: Mobile Toggle & Brand & Breadcrumb */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onToggleSidebar}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 lg:hidden transition-colors"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/dashboard" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <div className="hidden sm:block">
              <span className="font-extrabold text-base tracking-tight bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 dark:from-white dark:via-slate-200 dark:to-indigo-200 bg-clip-text text-transparent">
                Smart Campus
              </span>
              <span className="text-[10px] font-extrabold px-1.5 py-0.5 ml-1.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-mono">
                PRO v2.4
              </span>
            </div>
          </Link>

          {/* Breadcrumbs Navigation */}
          <div className="hidden xl:flex items-center gap-1.5 text-xs text-slate-400 font-medium ml-4 pl-4 border-l border-slate-200 dark:border-slate-800">
            <Link to="/dashboard" className="hover:text-slate-900 dark:hover:text-white flex items-center gap-1">
              <HomeIcon className="w-3.5 h-3.5" /> Portal
            </Link>
            {pathSegments.slice(1).map((seg, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3 h-3 text-slate-400" />
                <span className="capitalize text-slate-700 dark:text-slate-200 font-semibold truncate max-w-[120px]">
                  {seg.replace("-", " ")}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Center: Global Search Trigger */}
        <button 
          onClick={() => setIsSearchOpen(true)}
          className="hidden md:flex items-center gap-3 px-3.5 py-2 rounded-xl glass-input text-slate-500 dark:text-slate-400 w-60 lg:w-80 text-xs hover:border-blue-500/50 transition-all group shadow-sm"
        >
          <Search className="w-3.5 h-3.5 group-hover:text-blue-500 transition-colors" />
          <span className="flex-1 text-left">Search courses, faculty, documents...</span>
          <kbd className="hidden lg:inline-flex items-center gap-0.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700">
            Ctrl + K
          </kbd>
        </button>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          {/* Mobile Search Icon */}
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Role Persona Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/50 text-xs font-semibold hover:bg-indigo-100 transition-colors"
            >
              <Shield className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{user?.role || "Student"} Persona</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {isRoleMenuOpen && (
              <div className="absolute right-0 mt-2 w-52 glass-card rounded-2xl p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Select Role Persona
                </div>
                {[
                  { role: "Student", label: "Student View", icon: BookOpen, color: "text-blue-500" },
                  { role: "Faculty", label: "Faculty Professor", icon: UserCheck, color: "text-emerald-500" },
                  { role: "Admin", label: "Super Admin", icon: Shield, color: "text-purple-500" },
                  { role: "Placement", label: "Placement Director", icon: Briefcase, color: "text-amber-500" },
                ].map((r) => {
                  const Icon = r.icon;
                  return (
                    <button
                      key={r.role}
                      onClick={() => { switchRole(r.role); setIsRoleMenuOpen(false); }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors"
                    >
                      <Icon className={`w-4 h-4 ${r.color}`} /> {r.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Dark / Light Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Notifications Trigger */}
          <button 
            onClick={() => setIsNotifOpen(true)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white dark:ring-slate-900 animate-ping" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white dark:ring-slate-900" />
          </button>

          {/* User Profile Trigger & Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
            >
              <img 
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"}
                alt={user?.name || "User Profile"}
                className="w-8 h-8 rounded-lg object-cover ring-2 ring-blue-500/30"
              />
              <div className="hidden lg:block text-left">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">
                  {user?.name || "Alex Rivera"}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                  {user?.role || "Student"}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 glass-card rounded-2xl p-2 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="p-3 border-b border-slate-200 dark:border-slate-800 mb-1">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{user?.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
                </div>
                <button
                  onClick={() => { setIsProfileOpen(false); navigate("/dashboard/profile"); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors"
                >
                  <User className="w-4 h-4 text-blue-500" /> View Profile & Skills
                </button>
                <button
                  onClick={() => { setIsProfileOpen(false); navigate("/dashboard/ai-features/chat"); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-purple-500" /> AI Student Assistant
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-left transition-colors mt-1"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Global Command/Search Modal */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Slide-over Notifications Drawer */}
      <NotificationDrawer isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
    </>
  );
}

