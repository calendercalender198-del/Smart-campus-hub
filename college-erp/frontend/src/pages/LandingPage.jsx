import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Sparkles, ArrowRight, ShieldCheck, Zap, Globe, Award, Users, BookOpen, 
  ChevronRight, Star, Bus, CreditCard, FileSpreadsheet, Bot, CheckCircle,
  Play, MessageSquare, Building2
} from "lucide-react";
import Button from "../components/Button";
import Footer from "../components/Footer";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden font-sans selection:bg-blue-500 selection:text-white">
      {/* Background Radial Glow */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950 pointer-events-none" />

      {/* Header Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-200 bg-clip-text text-transparent">
            Smart Campus Hub
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#placements" className="hover:text-white transition-colors">Placements</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
          <a href="#stats" className="hover:text-white transition-colors">Campus Stats</a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition-colors"
          >
            Sign In
          </button>
          <Button
            variant="gradient"
            size="sm"
            icon={ArrowRight}
            iconPosition="right"
            onClick={() => navigate("/dashboard")}
          >
            Launch Portal
          </Button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-24 px-6 max-w-7xl mx-auto text-center">
        {/* Floating Background Blobs */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-indigo-600/20 blur-3xl pointer-events-none rounded-full" />

        {/* Glowing Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-extrabold mb-8 shadow-inner"
        >
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span>Next-Generation Enterprise Campus Operating System v2.4</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none max-w-5xl mx-auto"
        >
          The Intelligent Operating System for Modern <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">Universities</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-xl text-slate-400 max-w-3xl mx-auto font-normal leading-relaxed"
        >
          Unifying Attendance, Examinations, Transport GPS, Instant Fee Payments, AI Academic Guidance, and Corporate Placements in one ultra-sleek platform.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            variant="gradient"
            size="xl"
            icon={ArrowRight}
            iconPosition="right"
            onClick={() => navigate("/dashboard")}
          >
            Explore Live Dashboard
          </Button>
          <Button
            variant="secondary"
            size="xl"
            icon={Play}
            onClick={() => navigate("/register")}
          >
            Create Student Account
          </Button>
        </motion.div>

        {/* Live Glass Preview Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 relative rounded-3xl p-3 bg-gradient-to-b from-slate-800/80 to-slate-900/80 border border-slate-800 shadow-2xl overflow-hidden max-w-5xl mx-auto"
        >
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200"
            alt="Smart Campus Preview"
            className="rounded-2xl opacity-90 object-cover w-full h-80 sm:h-[450px]"
          />
        </motion.div>
      </section>

      {/* STATS SECTION */}
      <section id="stats" className="border-y border-slate-800/80 bg-slate-900/40 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-5xl font-extrabold text-white font-mono">15,000+</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">Active Campus Students</div>
          </div>
          <div>
            <div className="text-3xl sm:text-5xl font-extrabold text-blue-400 font-mono">99.8%</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">Placement Placement Rate</div>
          </div>
          <div>
            <div className="text-3xl sm:text-5xl font-extrabold text-indigo-400 font-mono">₹48 LPA</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">Highest Annual CTC Offer</div>
          </div>
          <div>
            <div className="text-3xl sm:text-5xl font-extrabold text-purple-400 font-mono">24/7</div>
            <div className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">AI Student Copilot Uptime</div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Engineered for Academic Excellence</h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            All 11+ university operational modules built into an intuitive, high-speed interface.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "AI Academic Copilot", desc: "Predict attendance thresholds, analyze CGPA trajectory, and generate custom exam preparation guides.", icon: Bot, color: "text-purple-400 bg-purple-500/10" },
            { title: "Live GPS Bus Tracking", desc: "Real-time transport routes, driver details, and student boarding notifications with live maps.", icon: Bus, color: "text-blue-400 bg-blue-500/10" },
            { title: "Instant Digital Payments", desc: "Pay tuition, hostel, and exam fees seamlessly via UPI, Cards, NetBanking with immediate receipts.", icon: CreditCard, color: "text-emerald-400 bg-emerald-500/10" },
            { title: "Automated Examinations", desc: "Instant hall ticket generation, revaluation requests, CGPA calculation, and digital marksheets.", icon: FileSpreadsheet, color: "text-amber-400 bg-amber-500/10" },
            { title: "Corporate Placement Cell", desc: "Track recruiting drives from Google, Microsoft, Apple, Nvidia, and Amazon with resume review AI.", icon: Award, color: "text-indigo-400 bg-indigo-500/10" },
            { title: "24/7 Emergency & Grievance", desc: "Submit hostel, academic, or infrastructure complaints with live status updates.", icon: ShieldCheck, color: "text-rose-400 bg-rose-500/10" },
          ].map((f, idx) => {
            const Icon = f.icon;
            return (
              <div key={idx} className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-blue-500/40 hover:-translate-y-1 transition-all group">
                <div className={`p-3 rounded-2xl w-fit ${f.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{f.title}</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* STUDENT TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-white">Loved by Students & Faculty</h2>
          <p className="text-xs text-slate-400 mt-2">Hear what our campus community says about Smart Campus Hub</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Siddharth Verma", role: "Computer Science '26", text: "The AI Copilot predicted my attendance margin perfectly before final exams. Plus, fee payments take less than 10 seconds now!", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" },
            { name: "Dr. Evelyn Vance", role: "Associate Professor", text: "Publishing course syllabi, grading papers, and verifying attendance takes half the time compared to our old legacy portal.", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" },
            { name: "Ananya Sharma", role: "Placement Representative", text: "Managing 40+ recruiting drives from Google and Microsoft with instant ATS resume scoring was a total game-changer for our batch.", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200" },
          ].map((t, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-slate-900/40 border border-slate-800 space-y-4">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed italic">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-2 border-t border-slate-800/60">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-500/30" />
                <div>
                  <div className="text-xs font-bold text-white">{t.name}</div>
                  <div className="text-[10px] text-slate-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RECRUITERS TICKER (Right to Left Infinite Marquee) */}
      <section id="placements" className="py-16 bg-slate-900/40 border-y border-slate-800/80 overflow-hidden">
        <div className="text-center mb-8 px-6">
          <p className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
            Top Global Corporate Partners & Recruiting Companies
          </p>
        </div>

        {/* Infinite Scroll Container */}
        <div className="relative w-full overflow-hidden flex">
          {/* Gradient Blur Fades on left and right edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee flex items-center gap-8 sm:gap-16">
            {[
              {
                name: "GOOGLE",
                color: "from-blue-500 via-rose-500 to-amber-500",
                logo: (
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                )
              },
              {
                name: "MICROSOFT",
                color: "from-rose-500 via-emerald-500 to-blue-500",
                logo: (
                  <div className="grid grid-cols-2 gap-0.5 w-6 h-6">
                    <div className="bg-[#F25022] rounded-xs" />
                    <div className="bg-[#7FBA00] rounded-xs" />
                    <div className="bg-[#00A4EF] rounded-xs" />
                    <div className="bg-[#FFB900] rounded-xs" />
                  </div>
                )
              },
              {
                name: "AMAZON",
                color: "from-amber-500 to-orange-500",
                logo: (
                  <div className="w-7 h-7 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-black text-sm border border-amber-500/30">
                    a
                  </div>
                )
              },
              {
                name: "APPLE",
                color: "from-slate-200 to-white",
                logo: (
                  <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 170 170">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-5.01.12-9.87-1.93-14.58-6.17-3.33-2.9-7.23-7.66-11.7-14.28-6.19-9.15-11.16-19.46-14.92-30.93-3.76-11.47-5.64-22.3-5.64-32.49 0-14.56 3.69-26.4 11.07-35.53 7.38-9.13 16.59-13.8 27.63-14.02 5.01 0 10.4 1.25 16.16 3.75 5.76 2.5 9.77 3.75 12.03 3.75 2.02 0 6.07-1.25 12.16-3.75 6.09-2.5 11.23-3.67 15.42-3.52 12.26.44 22.02 4.96 29.27 13.56-10.98 6.64-16.34 15.82-16.08 27.53.26 9.17 3.86 16.89 10.8 23.16 6.94 6.27 15.22 9.69 24.84 10.26-2.26 6.97-5.32 13.86-9.18 20.67zM119.22 31.81c0-7.09 2.56-13.86 7.68-20.31 5.12-6.45 11.58-10.39 19.38-11.82.44 1.33.66 2.6.66 3.82 0 7.21-2.61 14.15-7.83 20.82-5.22 6.67-11.72 10.59-19.5 11.76-.12-1.42-.39-2.84-.39-4.27z"/>
                  </svg>
                )
              },
              {
                name: "NVIDIA",
                color: "from-emerald-400 to-green-500",
                logo: (
                  <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-extrabold text-xs border border-emerald-500/40">
                    NV
                  </div>
                )
              },
              {
                name: "TCS INNOVATION",
                color: "from-indigo-400 to-purple-500",
                logo: (
                  <div className="w-7 h-7 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-extrabold text-xs border border-indigo-500/40">
                    TCS
                  </div>
                )
              },
            ].concat([
              {
                name: "GOOGLE",
                color: "from-blue-500 via-rose-500 to-amber-500",
                logo: (
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                )
              },
              {
                name: "MICROSOFT",
                color: "from-rose-500 via-emerald-500 to-blue-500",
                logo: (
                  <div className="grid grid-cols-2 gap-0.5 w-6 h-6">
                    <div className="bg-[#F25022] rounded-xs" />
                    <div className="bg-[#7FBA00] rounded-xs" />
                    <div className="bg-[#00A4EF] rounded-xs" />
                    <div className="bg-[#FFB900] rounded-xs" />
                  </div>
                )
              },
              {
                name: "AMAZON",
                color: "from-amber-500 to-orange-500",
                logo: (
                  <div className="w-7 h-7 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-black text-sm border border-amber-500/30">
                    a
                  </div>
                )
              },
              {
                name: "APPLE",
                color: "from-slate-200 to-white",
                logo: (
                  <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 170 170">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-5.01.12-9.87-1.93-14.58-6.17-3.33-2.9-7.23-7.66-11.7-14.28-6.19-9.15-11.16-19.46-14.92-30.93-3.76-11.47-5.64-22.3-5.64-32.49 0-14.56 3.69-26.4 11.07-35.53 7.38-9.13 16.59-13.8 27.63-14.02 5.01 0 10.4 1.25 16.16 3.75 5.76 2.5 9.77 3.75 12.03 3.75 2.02 0 6.07-1.25 12.16-3.75 6.09-2.5 11.23-3.67 15.42-3.52 12.26.44 22.02 4.96 29.27 13.56-10.98 6.64-16.34 15.82-16.08 27.53.26 9.17 3.86 16.89 10.8 23.16 6.94 6.27 15.22 9.69 24.84 10.26-2.26 6.97-5.32 13.86-9.18 20.67zM119.22 31.81c0-7.09 2.56-13.86 7.68-20.31 5.12-6.45 11.58-10.39 19.38-11.82.44 1.33.66 2.6.66 3.82 0 7.21-2.61 14.15-7.83 20.82-5.22 6.67-11.72 10.59-19.5 11.76-.12-1.42-.39-2.84-.39-4.27z"/>
                  </svg>
                )
              },
              {
                name: "NVIDIA",
                color: "from-emerald-400 to-green-500",
                logo: (
                  <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-extrabold text-xs border border-emerald-500/40">
                    NV
                  </div>
                )
              },
              {
                name: "TCS INNOVATION",
                color: "from-indigo-400 to-purple-500",
                logo: (
                  <div className="w-7 h-7 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-extrabold text-xs border border-indigo-500/40">
                    TCS
                  </div>
                )
              },
            ]).map((c, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-6 py-3 rounded-2xl glass-card border border-slate-800 hover:border-slate-700 transition-all flex-shrink-0 group cursor-pointer shadow-lg"
              >
                <div className="flex-shrink-0 group-hover:scale-110 transition-transform">
                  {c.logo}
                </div>
                <span className="font-mono text-base font-extrabold tracking-wider text-slate-200 group-hover:text-white transition-colors">
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* FOOTER */}
      <Footer />
    </div>
  );
}

