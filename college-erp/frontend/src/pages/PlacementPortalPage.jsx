import React, { useState } from "react";
import { Briefcase, Building2, Calendar, MapPin, DollarSign, Award, CheckCircle, ExternalLink, Filter } from "lucide-react";

export default function PlacementPortalPage() {
  const [filterDept, setFilterDept] = useState("All");

  const drives = [
    { id: 1, company: "Google Cloud Labs", role: "Software Development Engineer (SDE-1)", ctc: "₹ 24.5 LPA", date: "August 12, 2026", dept: "CS/IT", venue: "Main Auditorium", status: "Upcoming", logo: "🚀" },
    { id: 2, company: "Microsoft Azure Engineering", role: "Cloud Solutions Architect Intern", ctc: "₹ 21.0 LPA", date: "August 18, 2026", dept: "CS/ECE", venue: "Virtual Online", status: "Open for Application", logo: "💻" },
    { id: 3, company: "Tesla Energy Systems", role: "Embedded Systems Developer", ctc: "₹ 18.0 LPA", date: "September 02, 2026", dept: "ECE/EEE", venue: "Innovation Center", status: "Shortlist Out", logo: "⚡" },
    { id: 4, company: "Goldman Sachs Technology", role: "Quantitative Analyst", ctc: "₹ 28.0 LPA", date: "September 10, 2026", dept: "CS/EE/Maths", venue: "Seminar Hall 2", status: "Upcoming", logo: "🏦" },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-8 -translate-y-8">
          <Briefcase className="w-96 h-96" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md mb-3">
            <Award className="w-4 h-4" /> Season 2026 Recruitment Drive
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Campus Placement & Career Portal</h1>
          <p className="mt-2 text-orange-100 text-sm sm:text-base leading-relaxed">
            Discover top tier enterprise recruiters, track application timelines, access interview preparation kits, and register for upcoming hiring drives.
          </p>
        </div>
      </div>

      {/* Placement Stats Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-bold text-slate-400 uppercase">Highest Package Offered</div>
          <div className="text-2xl font-black text-amber-500 mt-1">₹ 44.0 LPA</div>
          <div className="text-xs text-slate-500 mt-0.5">International Cloud Systems</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-bold text-slate-400 uppercase">Average Package (2026)</div>
          <div className="text-2xl font-black text-emerald-500 mt-1">₹ 14.8 LPA</div>
          <div className="text-xs text-slate-500 mt-0.5">↑ +18% from previous batch</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-bold text-slate-400 uppercase">Total Offers Released</div>
          <div className="text-2xl font-black text-blue-500 mt-1">342 Offers</div>
          <div className="text-xs text-slate-500 mt-0.5">Across 85+ Tier-1 Recruiters</div>
        </div>
      </div>

      {/* Drives Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Active Campus Hiring Drives</h3>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
              className="text-xs rounded-xl glass-input px-3 py-1.5 border border-slate-200 dark:border-slate-800"
            >
              <option value="All">All Departments</option>
              <option value="CS/IT">Computer Science / IT</option>
              <option value="ECE/EEE">Electronics & Electrical</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {drives.map((drive) => (
            <div key={drive.id} className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-2xl flex items-center justify-center">
                      {drive.logo}
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-slate-900 dark:text-white">{drive.company}</h4>
                      <p className="text-xs text-slate-500">{drive.role}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {drive.status}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/60 grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                    <DollarSign className="w-4 h-4 text-emerald-500" />
                    <span className="font-semibold">{drive.ctc}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                    <Calendar className="w-4 h-4 text-amber-500" />
                    <span>{drive.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    <span>{drive.venue}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                    <Building2 className="w-4 h-4 text-purple-500" />
                    <span>Eligible: {drive.dept}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button className="flex-1 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-amber-500/20 transition-all text-center">
                  Apply Now
                </button>
                <button className="px-3 py-2.5 glass-card rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
