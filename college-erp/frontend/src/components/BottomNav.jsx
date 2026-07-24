import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, GraduationCap, Bot, Bell, Settings } from "lucide-react";

export default function BottomNav() {
  const navItems = [
    { to: "/dashboard", label: "Home", icon: LayoutDashboard },
    { to: "/dashboard/academics", label: "Academics", icon: GraduationCap },
    { to: "/dashboard/ai-features/chat", label: "AI Copilot", icon: Bot },
    { to: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/90 backdrop-blur-xl border-t border-slate-800 px-4 py-2">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/dashboard"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 text-[10px] font-bold transition-all ${
                  isActive ? "text-blue-400 scale-105" : "text-slate-400 hover:text-slate-200"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
