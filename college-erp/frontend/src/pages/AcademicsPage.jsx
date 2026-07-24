import React, { useState } from "react";
import { GraduationCap, BookOpen, Clock, Download, Plus, Search, CheckCircle2, FileText, Layers, Award } from "lucide-react";

export default function AcademicsPage() {
  const [activeTab, setActiveTab] = useState("courses");
  const [searchQuery, setSearchQuery] = useState("");

  const courses = [
    { code: "CS-401", title: "Advanced Machine Learning & Neural Nets", dept: "Computer Science", credits: 4, semester: "Sem 7", instructor: "Dr. Aris Thorne", room: "Lab 302", time: "Mon, Wed 10:00 - 11:30 AM" },
    { code: "CS-405", title: "Distributed Cloud Architecture", dept: "Computer Science", credits: 3, semester: "Sem 7", instructor: "Prof. Elena Rostova", room: "Hall B", time: "Tue, Thu 02:00 - 03:30 PM" },
    { code: "EC-302", title: "VLSI System Design & Signal Processing", dept: "Electronics", credits: 4, semester: "Sem 5", instructor: "Dr. Rajesh Kumar", room: "ECE Lab 1", time: "Wed, Fri 11:30 - 01:00 PM" },
    { code: "ME-204", title: "Thermodynamics & Heat Transfer", dept: "Mechanical", credits: 3, semester: "Sem 4", instructor: "Prof. Marcus Vance", room: "Mech Hall 4", time: "Mon, Thu 09:00 - 10:30 AM" },
  ];

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.dept.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-8 -translate-y-8">
          <GraduationCap className="w-96 h-96" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md mb-3">
            <Award className="w-4 h-4" /> Academic Year 2025 - 2026
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Academic Curriculum & Courses</h1>
          <p className="mt-2 text-blue-100 text-sm sm:text-base leading-relaxed">
            Manage degree requirements, course syllabi, classroom timetables, and department electives seamlessly.
          </p>
        </div>
      </div>

      {/* Control Bar & Tabs */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 bg-slate-200/60 dark:bg-slate-800/60 p-1.5 rounded-2xl w-full sm:w-auto">
          {["courses", "timetable", "syllabus"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold capitalize transition-all flex-1 sm:flex-initial ${
                activeTab === tab
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-md"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search course or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl glass-input border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50"
            />
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-lg shadow-blue-500/25 flex items-center gap-2 transition-all">
            <Plus className="w-4 h-4" /> Add Course
          </button>
        </div>
      </div>

      {/* Main Tab Content */}
      {activeTab === "courses" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {filteredCourses.map((c) => (
            <div key={c.code} className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 hover:border-blue-500/50 transition-all group">
              <div className="flex justify-between items-start">
                <span className="px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 text-xs font-bold font-mono">
                  {c.code}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" /> {c.credits} Credits
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-3 group-hover:text-blue-600 transition-colors">
                {c.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Department: {c.dept}</p>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/60 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Instructor</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{c.instructor}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Classroom</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{c.room}</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-indigo-500" /> {c.time}
                </span>
                <button className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1">
                  <Download className="w-3.5 h-3.5" /> Syllabus PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "timetable" && (
        <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Weekly Schedule Overview</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 text-xs uppercase font-bold">
                <tr>
                  <th className="p-3">Time</th>
                  <th className="p-3">Monday</th>
                  <th className="p-3">Tuesday</th>
                  <th className="p-3">Wednesday</th>
                  <th className="p-3">Thursday</th>
                  <th className="p-3">Friday</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                <tr>
                  <td className="p-3 font-mono text-slate-500">09:00 - 10:30 AM</td>
                  <td className="p-3 bg-blue-500/10 text-blue-700 dark:text-blue-300 rounded font-semibold">CS-401 (Lab 302)</td>
                  <td className="p-3 text-slate-400">-</td>
                  <td className="p-3 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 rounded font-semibold">EC-302 (Lab 1)</td>
                  <td className="p-3 bg-purple-500/10 text-purple-700 dark:text-purple-300 rounded font-semibold">CS-405 (Hall B)</td>
                  <td className="p-3 text-slate-400">-</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-slate-500">11:00 - 12:30 PM</td>
                  <td className="p-3 text-slate-400">-</td>
                  <td className="p-3 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 rounded font-semibold">ME-204 (Hall 4)</td>
                  <td className="p-3 bg-blue-500/10 text-blue-700 dark:text-blue-300 rounded font-semibold">CS-401 (Lab 302)</td>
                  <td className="p-3 text-slate-400">-</td>
                  <td className="p-3 bg-amber-500/10 text-amber-700 dark:text-amber-300 rounded font-semibold">Sem Seminar</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "syllabus" && (
        <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Curriculum Repository</h3>
          {["Computer Science & Engineering 2026", "Electronics & Communication 2026", "Mechanical Engineering 2026"].map((pdf, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-blue-500" />
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{pdf}</div>
                  <div className="text-xs text-slate-500">Updated June 2026 • Approved by Senate</div>
                </div>
              </div>
              <button className="px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold hover:bg-blue-500/20 transition-colors">
                Download PDF
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
