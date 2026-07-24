import React, { useState } from "react";
import { Home, Users, Key, Utensils, Shield, Plus, Clock, CheckCircle } from "lucide-react";

export default function HostelManagementPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-8 -translate-y-8">
          <Home className="w-96 h-96" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md mb-3">
            <Shield className="w-4 h-4" /> Residential Campus Life
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Hostel & Residence Portal</h1>
          <p className="mt-2 text-violet-100 text-sm sm:text-base leading-relaxed">
            Manage room allocations, request digital e-gate passes, view daily mess food menus, and log maintenance tickets.
          </p>
        </div>
      </div>

      {/* Info Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">My Room Allocation</div>
            <div className="text-2xl font-black text-violet-600 dark:text-violet-400 mt-1">Block B - Room 304</div>
            <div className="text-xs text-slate-500 mt-0.5">AC Double Occupancy</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center font-bold">
            <Key className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Warden In-Charge</div>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">Prof. V. Sharma</div>
            <div className="text-xs text-slate-500 mt-0.5">+91 98765-43210</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Today's Mess Menu</div>
            <div className="text-2xl font-black text-emerald-500 mt-1">Special Thali</div>
            <div className="text-xs text-slate-500 mt-0.5">Dinner: Paneer Butter Masala</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <Utensils className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Gate Pass & Maintenance Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gate Pass Status */}
        <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Active Gate Pass / Out-Pass</h3>
            <button className="px-3 py-1.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors">
              <Plus className="w-4 h-4" /> Request Out-Pass
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex justify-between items-start">
              <span className="font-bold text-sm text-slate-900 dark:text-white">Weekend Home Visit</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                Approved by Warden
              </span>
            </div>
            <p className="text-xs text-slate-500">Departure: Saturday 08:00 AM • Return: Sunday 08:00 PM</p>
            <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-400 font-mono">
              <Clock className="w-3.5 h-3.5" /> Pass Code: #GP-883921
            </div>
          </div>
        </div>

        {/* Room Complaints / Maintenance */}
        <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Maintenance Tickets</h3>
            <button className="px-3 py-1.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-900 dark:text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors">
              <Plus className="w-4 h-4" /> Log Ticket
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">AC Filter Cleaning Request</div>
                <div className="text-xs text-slate-500">Logged yesterday • Maintenance Staff Assigned</div>
              </div>
              <span className="px-2 py-1 rounded bg-amber-500/10 text-amber-600 text-xs font-bold">In Progress</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
