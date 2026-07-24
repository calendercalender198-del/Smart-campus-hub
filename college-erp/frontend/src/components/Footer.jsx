import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, Phone, Mail, MapPin, Globe, Shield, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#070a11] py-12 px-6 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Campus Info & Brand */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 dark:from-white dark:via-slate-200 dark:to-indigo-200 bg-clip-text text-transparent">
              Smart Campus Hub
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            The next-generation enterprise campus operating system designed for modern universities, faculty, students, and administration.
          </p>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Campus Systems 100% Operational
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
            Core Portals
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
            <li><Link to="/dashboard" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Student Dashboard</Link></li>
            <li><Link to="/dashboard/academics" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Academic Syllabus & Schedule</Link></li>
            <li><Link to="/dashboard/attendance" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Attendance Tracker</Link></li>
            <li><Link to="/dashboard/placement" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Corporate Placement Cell</Link></li>
            <li><Link to="/dashboard/ai-features/chat" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">AI Academic Copilot</Link></li>
          </ul>
        </div>

        {/* Emergency & Support Contacts */}
        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
            24/7 Campus Emergency
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-rose-500 flex-shrink-0" />
              <span>Campus Hotline: <strong>+1 (800) 555-0199</strong></span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
              <span>Helpdesk: <strong>support@smartcampus.edu</strong></span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>Admin Block, Tech Square Campus</span>
            </li>
          </ul>
        </div>

        {/* Newsletter & Updates */}
        <div>
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
            Campus Announcements
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Subscribe to official university bulletins & placement alerts.
          </p>
          <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed to Campus Bulletin!"); }} className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your campus email..."
              required
              className="flex-1 px-3 py-2 text-xs rounded-xl glass-input text-slate-900 dark:text-white focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-md"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span>Smart Campus Hub OS © 2026 Enterprise Edition. Built with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
        </div>
        <div className="flex gap-6 font-semibold">
          <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Privacy Policy: All campus data encrypted with AES-256."); }} className="hover:text-slate-900 dark:hover:text-white">Privacy Policy</a>
          <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Terms of Service: Authorized university use only."); }} className="hover:text-slate-900 dark:hover:text-white">Terms of Service</a>
          <a href="#accessibility" onClick={(e) => { e.preventDefault(); alert("Accessibility Statement: WCAG 2.1 AA Compliant."); }} className="hover:text-slate-900 dark:hover:text-white">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
