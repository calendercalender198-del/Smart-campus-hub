import React, { useState } from "react";
import { CheckSquare, Calendar, AlertTriangle, FileText, CheckCircle, Clock, Plus, ShieldCheck } from "lucide-react";

export default function AttendanceTrackerPage() {
  const [activeSubTab, setActiveSubTab] = useState("overview");

  const attendanceData = [
    { subject: "Machine Learning (CS-401)", total: 42, attended: 38, percent: 90.4, status: "Good" },
    { subject: "Cloud Architecture (CS-405)", total: 36, attended: 31, percent: 86.1, status: "Good" },
    { subject: "Signal Processing (EC-302)", total: 40, attended: 29, percent: 72.5, status: "Warning" },
    { subject: "Thermodynamics (ME-204)", total: 30, attended: 27, percent: 90.0, status: "Good" },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-8 -translate-y-8">
          <CheckSquare className="w-96 h-96" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md mb-3">
            <ShieldCheck className="w-4 h-4" /> Live Attendance Tracking
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Smart Attendance & Leave Portal</h1>
          <p className="mt-2 text-emerald-100 text-sm sm:text-base leading-relaxed">
            Monitor real-time course attendance, track minimum percentage thresholds, and submit medical or duty leave applications online.
          </p>
        </div>
      </div>

      {/* Stats Quick Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Overall Attendance</div>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">84.7%</div>
            <div className="text-[11px] text-emerald-500 font-medium mt-1">✓ Safe (Above 75% Criteria)</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-lg">
            85%
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Total Classes Conducted</div>
            <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">148</div>
            <div className="text-[11px] text-slate-500 font-medium mt-1">125 Classes Attended</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Shortage Warning</div>
            <div className="text-2xl font-black text-amber-500 mt-1">1 Subject</div>
            <div className="text-[11px] text-amber-500 font-medium mt-1">EC-302 below 75% threshold</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Duty / Medical Leave</div>
            <div className="text-2xl font-black text-indigo-500 mt-1">2 Days</div>
            <div className="text-[11px] text-indigo-500 font-medium mt-1">Approved by Head of Dept</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Subject-Wise Breakdown Table */}
      <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Subject-wise Attendance Heatmap</h3>
          <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all">
            <Plus className="w-4 h-4" /> Apply for Leave
          </button>
        </div>

        <div className="space-y-4">
          {attendanceData.map((item, index) => (
            <div key={index} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <span className="font-bold text-sm text-slate-900 dark:text-white">{item.subject}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500">
                    {item.attended} / {item.total} Attended
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    item.status === 'Good' 
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' 
                      : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                  }`}>
                    {item.percent}% ({item.status})
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    item.percent >= 75 ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : 'bg-gradient-to-r from-amber-500 to-rose-500'
                  }`}
                  style={{ width: `${item.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
