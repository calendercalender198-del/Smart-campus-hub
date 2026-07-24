import React, { useState } from "react";
import { FileCheck, CheckCircle2, Clock, Upload, AlertCircle, Award, User, ShieldCheck } from "lucide-react";

export default function AdmissionPortalPage() {
  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-teal-600 via-emerald-600 to-green-600 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-8 -translate-y-8">
          <FileCheck className="w-96 h-96" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md mb-3">
            <ShieldCheck className="w-4 h-4" /> Academic Session 2026-2030
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Admissions & Verification Portal</h1>
          <p className="mt-2 text-emerald-100 text-sm sm:text-base leading-relaxed">
            Track fresh applicant registrations, merit rankings, document verification approvals, and fee deposit confirmations.
          </p>
        </div>
      </div>

      {/* Workflow Progress Card */}
      <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Application Workflow Progression</h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {[
            { step: "1. Online Form", status: "Completed", date: "June 10", done: true },
            { step: "2. Doc Verification", status: "Verified", date: "June 15", done: true },
            { step: "3. Merit Allotment", status: "Allocated", date: "June 20", done: true },
            { step: "4. Seat Confirmation", status: "Confirmed", date: "June 25", done: true },
          ].map((s, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm">
                ✓
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">{s.step}</div>
                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">{s.status} • {s.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Document Verification Table */}
      <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Uploaded Admission Documents</h3>
          <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors">
            <Upload className="w-4 h-4" /> Upload New Document
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 text-xs uppercase font-bold">
              <tr>
                <th className="p-3">Document Type</th>
                <th className="p-3">Uploaded Date</th>
                <th className="p-3">Verification Officer</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              <tr>
                <td className="p-3 font-semibold text-slate-900 dark:text-white">Grade 12 Senior Secondary Marksheet</td>
                <td className="p-3 text-slate-500">June 12, 2026</td>
                <td className="p-3 text-slate-700 dark:text-slate-300">Registrar Office</td>
                <td className="p-3"><span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">Verified</span></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-900 dark:text-white">National Entrance Score Card (JEE Advanced)</td>
                <td className="p-3 text-slate-500">June 12, 2026</td>
                <td className="p-3 text-slate-700 dark:text-slate-300">Admissions Cell</td>
                <td className="p-3"><span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">Verified</span></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-900 dark:text-white">Transfer & Character Certificate</td>
                <td className="p-3 text-slate-500">June 14, 2026</td>
                <td className="p-3 text-slate-700 dark:text-slate-300">Student Affairs</td>
                <td className="p-3"><span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">Verified</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
