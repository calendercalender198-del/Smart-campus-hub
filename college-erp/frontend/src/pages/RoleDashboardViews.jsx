import React from "react";
import { Link } from "react-router-dom";
import { 
  BookOpen, Clock, Calendar, CheckCircle2, TrendingUp, AlertCircle, 
  Award, FileSpreadsheet, Users, DollarSign, Activity, Zap, ArrowUpRight,
  Sparkles, Shield, UserCheck, Briefcase, ChevronRight, Sun, CloudRain,
  CheckSquare, FileText
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line
} from "recharts";
import StatCard from "../components/StatCard";
import CalendarView from "../components/CalendarView";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

// Sample Analytics Data
const CGPA_TREND = [
  { semester: "Sem 1", gpa: 3.65 },
  { semester: "Sem 2", gpa: 3.72 },
  { semester: "Sem 3", gpa: 3.80 },
  { semester: "Sem 4", gpa: 3.85 },
  { semester: "Sem 5", gpa: 3.89 },
];

const ATTENDANCE_DATA = [
  { subject: "Deep Learning", attendance: 96 },
  { subject: "Data Structures", attendance: 92 },
  { subject: "Operating Systems", attendance: 88 },
  { subject: "Cloud Computing", attendance: 95 },
  { subject: "AI Ethics", attendance: 100 },
];

const PLACEMENT_STATS = [
  { company: "Google", offers: 18, package: "45 LPA" },
  { company: "Microsoft", offers: 24, package: "42 LPA" },
  { company: "Amazon", offers: 32, package: "36 LPA" },
  { company: "Apple", offers: 12, package: "48 LPA" },
  { company: "Nvidia", offers: 15, package: "40 LPA" },
];

export function StudentDashboardView() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner Greeting */}
      <div className="relative overflow-hidden glass-card p-6 lg:p-8 rounded-3xl bg-gradient-to-r from-blue-600/90 via-indigo-600/90 to-purple-600/90 text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-blue-200 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Academic Year 2025 - 2026
            </div>
            <h1 className="text-2xl lg:text-4xl font-extrabold mt-1 tracking-tight">
              Welcome back, {user?.name || "Alex"} 👋
            </h1>
            <p className="text-sm text-blue-100/90 mt-1 max-w-xl">
              {user?.department || "Computer Science"} · Batch {user?.batch || "2023-2027"}. Your overall academic performance is in the top <span className="font-bold text-amber-300">5%</span> of your batch!
            </p>
          </div>

          <div className="flex gap-3">
            <Link to="/dashboard/ai-features/chat">
              <Button variant="secondary" size="md" icon={Sparkles}>
                AI Study Assistant
              </Button>
            </Link>
            <Link to="/dashboard/academics">
              <Button variant="outline" size="md" icon={FileSpreadsheet} className="text-white border-white/30 hover:bg-white/15">
                Grade Card
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Overall CGPA"
          value={user?.cgpa || "3.89"}
          change="+0.04 vs last semester"
          isPositive={true}
          icon={Award}
          color="purple"
          subtitle="Rank #14 in CSE Dept"
        />
        <StatCard
          title="Attendance Score"
          value={user?.attendance || "94.2%"}
          change="Eligible for Exams"
          isPositive={true}
          icon={CheckCircle2}
          color="emerald"
          subtitle="Min threshold 75%"
        />
        <StatCard
          title="Credits Completed"
          value="112 / 160"
          change="70% Completed"
          isPositive={true}
          icon={BookOpen}
          color="blue"
          subtitle="Semester 6 Active"
        />
        <StatCard
          title="Pending Tuition Fee"
          value="₹0.00"
          change="Paid via UPI"
          isPositive={true}
          icon={DollarSign}
          color="amber"
          subtitle="Receipt #REC-9824"
        />
      </div>

      {/* Main Grid: Charts & Today's Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* GPA Progress Area Chart */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                GPA Trajectory & Academic Growth
              </h3>
              <p className="text-xs text-slate-500">Semester-by-semester Grade Point Average evolution</p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400">
              Cum. GPA: 3.89
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CGPA_TREND}>
                <defs>
                  <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="semester" stroke="#94a3b8" fontSize={12} />
                <YAxis domain={[3.0, 4.0]} stroke="#94a3b8" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.85)', 
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff' 
                  }} 
                />
                <Area type="monotone" dataKey="gpa" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorGpa)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Today's Timetable & Weather Widget */}
        <div className="space-y-6">
          <div className="glass-card p-5 rounded-3xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent border border-amber-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sun className="w-8 h-8 text-amber-500 animate-spin-slow" />
              <div>
                <div className="text-xs font-bold text-slate-800 dark:text-white">Campus Weather</div>
                <div className="text-[11px] text-slate-500">Sunny, 28°C · Tech Square</div>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-xl">AQI 42 (Good)</span>
          </div>

          <div className="glass-card p-6 rounded-3xl flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500" /> Today's Classes
              </h3>
              <span className="text-xs font-semibold text-slate-400">Friday, July 24</span>
            </div>

            <div className="space-y-3 flex-1">
              {[
                { time: "09:00 - 10:30 AM", subject: "Deep Learning Architectures", room: "Lab 402", teacher: "Dr. Vance", status: "Completed" },
                { time: "11:00 - 12:30 PM", subject: "Data Structures & Algorithms", room: "Hall B", teacher: "Prof. Miller", status: "Ongoing" },
                { time: "02:00 - 03:30 PM", subject: "Neural Networks Seminar", room: "Auditorium 1", teacher: "Dr. Chen", status: "Upcoming" },
              ].map((cls, i) => (
                <div key={i} className="p-3.5 rounded-2xl glass-panel flex items-start justify-between border-l-4 border-l-blue-500">
                  <div>
                    <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{cls.subject}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{cls.room} · {cls.teacher}</div>
                    <div className="text-[10px] font-mono text-blue-600 dark:text-blue-400 mt-1">{cls.time}</div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    cls.status === "Completed" ? "bg-emerald-500/10 text-emerald-600" :
                    cls.status === "Ongoing" ? "bg-blue-500/10 text-blue-600 animate-pulse" : "bg-slate-500/10 text-slate-500"
                  }`}>
                    {cls.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Calendar System */}
      <CalendarView />
    </div>
  );
}

export function FacultyDashboardView() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="glass-card p-6 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-xl">
        <h1 className="text-2xl font-bold">Faculty Portal — Dr. Evelyn Vance</h1>
        <p className="text-xs text-emerald-100 mt-1">Associate Professor · AI & Data Science Department</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Active Enrolled Students" value="284" change="+12 this term" isPositive={true} icon={Users} color="emerald" />
        <StatCard title="Pending Grading Queue" value="18 Papers" change="Due in 2 days" isPositive={false} icon={FileSpreadsheet} color="amber" />
        <StatCard title="Course Rating" value="4.92 / 5.0" change="Top Faculty" isPositive={true} icon={Award} color="purple" />
      </div>

      <div className="glass-card p-6 rounded-3xl">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Subject Attendance & Average Performance</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ATTENDANCE_DATA}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
              <XAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff' }} />
              <Bar dataKey="attendance" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function AdminDashboardView() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="glass-card p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white shadow-2xl border border-purple-500/20">
        <div className="flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider">
          <Shield className="w-4 h-4" /> Super Administrator Console
        </div>
        <h1 className="text-2xl font-extrabold mt-1">Campus Infrastructure & Analytics</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard title="Total Enrolled Students" value="4,820" change="+8.4% YoY" isPositive={true} icon={Users} color="blue" />
        <StatCard title="Active Faculty Staff" value="310" change="100% Verified" isPositive={true} icon={UserCheck} color="emerald" />
        <StatCard title="Annual Fee Revenue" value="₹14.8 Cr" change="+14.2%" isPositive={true} icon={DollarSign} color="purple" />
        <StatCard title="System Uptime" value="99.98%" change="Healthy" isPositive={true} icon={Activity} color="emerald" />
      </div>
    </div>
  );
}

export function PlacementDashboardView() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="glass-card p-6 rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white shadow-xl">
        <h1 className="text-2xl font-bold">Campus Placement & Corporate Relations Cell</h1>
        <p className="text-xs text-amber-100 mt-1">Batch 2026 Recruitment Highlights</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Highest Package" value="₹48.0 LPA" change="Apple International" isPositive={true} icon={Award} color="amber" />
        <StatCard title="Average CTC" value="₹12.4 LPA" change="+18.5% YoY" isPositive={true} icon={TrendingUp} color="emerald" />
        <StatCard title="Total Placement Rate" value="94.6%" change="456 / 482 Placed" isPositive={true} icon={Briefcase} color="purple" />
      </div>

      <div className="glass-card p-6 rounded-3xl">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Top Hiring Corporate Partners</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {PLACEMENT_STATS.map((p, idx) => (
            <div key={idx} className="p-4 rounded-2xl glass-panel flex items-center justify-between border-l-4 border-l-amber-500">
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">{p.company}</div>
                <div className="text-xs text-slate-500">{p.offers} Offers Extended</div>
              </div>
              <div className="text-xs font-extrabold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-xl">
                {p.package}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RoleDashboardViews() {
  const { user } = useAuth();
  const role = user?.role || "Student";

  if (role === "Faculty") return <FacultyDashboardView />;
  if (role === "Admin") return <AdminDashboardView />;
  if (role === "Placement Director" || role === "Placement") return <PlacementDashboardView />;
  return <StudentDashboardView />;
}

