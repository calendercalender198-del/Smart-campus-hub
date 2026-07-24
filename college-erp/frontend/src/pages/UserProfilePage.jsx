import React, { useState } from "react";
import { 
  User, Mail, Shield, Phone, MapPin, GraduationCap, Calendar, Lock, Key, 
  CheckCircle, Sparkles, QrCode, Download, Award, Briefcase, Code, Plus,
  FileText, ExternalLink
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function UserProfilePage() {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);

  const [profileData, setProfileData] = useState({
    name: user?.name || "Alex Rivera",
    email: user?.email || "alex.rivera@university.edu",
    phone: "+1 (555) 234-5678",
    department: "Computer Science & Engineering",
    batch: "2023 - 2027",
    cgpa: "3.89",
    skills: ["React.js", "Python", "Deep Learning", "Tailwind CSS", "Node.js", "PostgreSQL"],
    projects: [
      { name: "Autonomous Drone Navigation", tech: "Python, OpenCV, ROS", status: "Published in IEEE" },
      { name: "Smart Campus ERP OS", tech: "React, Tailwind, Express", status: "Active System" },
    ]
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Profile Header Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="relative">
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300"}
                alt="User Profile"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover ring-4 ring-white/30 shadow-2xl"
              />
              <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-400 ring-2 ring-white" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Official Campus Account
              </div>
              <h1 className="text-2xl sm:text-3xl font-black">{profileData.name}</h1>
              <p className="text-blue-100 text-sm font-medium mt-0.5">{profileData.email}</p>
              <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-2 text-xs">
                <span className="px-3 py-1 rounded-lg bg-white/20 font-bold">Role: {user?.role || "Student"}</span>
                <span className="px-3 py-1 rounded-lg bg-white/20 font-bold">{profileData.department}</span>
                <span className="px-3 py-1 rounded-lg bg-white/20 font-bold">CGPA: {profileData.cgpa}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              icon={Download}
              className="text-white border-white/30 hover:bg-white/15"
              onClick={() => alert("Downloading verified Academic Resume PDF...")}
            >
              Resume PDF
            </Button>
            <div className="glass-card p-3 rounded-2xl bg-white/10 backdrop-blur-md text-center hidden md:block">
              <QrCode className="w-14 h-14 mx-auto text-white" />
              <span className="text-[9px] uppercase tracking-wider font-bold block mt-1">Smart ID</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        {["profile", "achievements", "security"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSection(tab)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold capitalize transition-all ${
              activeSection === tab
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Profile Details Tab */}
      {activeSection === "profile" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-card p-6 rounded-3xl space-y-6">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Personal & Academic Details</h3>
              <Button size="sm" variant="outline" onClick={() => setIsEditing(!isEditing)}>
                {isEditing ? "Save Details" : "Edit Profile"}
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="text-slate-400 font-bold block mb-1">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full p-2 rounded-xl glass-input text-slate-900 dark:text-white"
                  />
                ) : (
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{profileData.name}</span>
                )}
              </div>

              <div>
                <label className="text-slate-400 font-bold block mb-1">Institutional Email</label>
                <span className="font-bold text-slate-900 dark:text-white text-sm">{profileData.email}</span>
              </div>

              <div>
                <label className="text-slate-400 font-bold block mb-1">Phone Contact</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    className="w-full p-2 rounded-xl glass-input text-slate-900 dark:text-white"
                  />
                ) : (
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{profileData.phone}</span>
                )}
              </div>

              <div>
                <label className="text-slate-400 font-bold block mb-1">Degree Program</label>
                <span className="font-bold text-slate-900 dark:text-white text-sm">B.Tech in Computer Science</span>
              </div>
            </div>

            {/* Skills Pills */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                Technical Skills & Competencies
              </h4>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 text-xs font-bold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Side ID Badge Preview */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
              Campus ID Card
            </h3>

            <div className="p-5 rounded-2xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 text-white shadow-2xl border border-indigo-500/30 relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[9px] font-mono tracking-widest text-indigo-400 uppercase">SMART CAMPUS ID</div>
                  <div className="text-xs font-extrabold mt-0.5">UNIVERSITY POLYTECHNIC</div>
                </div>
                <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
              </div>

              <div className="mt-6 flex items-center gap-4">
                <img
                  src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"}
                  className="w-14 h-14 rounded-xl object-cover ring-2 ring-indigo-400"
                />
                <div>
                  <div className="text-sm font-bold">{profileData.name}</div>
                  <div className="text-xs text-indigo-300">Roll: #2023-CS-1082</div>
                  <div className="text-[10px] text-slate-400">Valid: 06/2027</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Achievements & Projects Tab */}
      {activeSection === "achievements" && (
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Academic Certifications & Honors</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "IEEE AI Research Scholar Award 2025", org: "IEEE Computer Society", date: "Dec 2025" },
                { title: "National Hackathon First Runner-Up", org: "Innovation Cell Govt of India", date: "Oct 2025" },
              ].map((cert, idx) => (
                <div key={idx} className="p-4 rounded-2xl glass-panel flex items-center gap-3 border-l-4 border-l-purple-500">
                  <Award className="w-6 h-6 text-purple-500 flex-shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{cert.title}</div>
                    <div className="text-[11px] text-slate-500">{cert.org} · {cert.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Featured Project Portfolio</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profileData.projects.map((proj, idx) => (
                <div key={idx} className="p-4 rounded-2xl glass-panel space-y-2 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{proj.name}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600">{proj.status}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono">Tech: {proj.tech}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Security Tab */}
      {activeSection === "security" && (
        <div className="glass-card p-6 rounded-3xl max-w-xl space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Security Settings</h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Current Password</label>
              <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 rounded-xl glass-input text-slate-900 dark:text-white" />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">New Password</label>
              <input type="password" placeholder="••••••••" className="w-full px-3 py-2.5 rounded-xl glass-input text-slate-900 dark:text-white" />
            </div>
            <Button variant="gradient" size="md" onClick={() => alert("Password successfully updated!")}>
              Update Password
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

