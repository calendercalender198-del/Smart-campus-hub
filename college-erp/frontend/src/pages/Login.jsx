import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Mail, Lock, Eye, EyeOff, Shield, BookOpen, UserCheck, Briefcase, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";

export default function Login() {
  const [email, setEmail] = useState("alex.rivera@campus.edu");
  const [password, setPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState("Student");

  const navigate = useNavigate();
  const { login, mockUsers } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    const userToLogin = mockUsers[selectedRole] || {
      name: email.split("@")[0] || "User",
      email,
      role: selectedRole,
      department: "Computer Science",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    };
    login(userToLogin);
    navigate("/dashboard");
  };

  const handleRoleQuickSelect = (roleKey) => {
    setSelectedRole(roleKey);
    const mock = mockUsers[roleKey];
    if (mock) {
      setEmail(mock.email);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6 font-sans relative overflow-hidden selection:bg-blue-500 selection:text-white">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-4xl glass-card rounded-3xl overflow-hidden border border-slate-800 shadow-2xl grid grid-cols-1 lg:grid-cols-2 relative z-10">
        
        {/* Left Side: Branding Banner */}
        <div className="p-8 lg:p-12 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          
          <div>
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <span className="font-bold text-xl tracking-tight">Smart Campus Hub</span>
            </Link>

            <div className="mt-12 space-y-3">
              <h2 className="text-3xl font-extrabold tracking-tight">
                Enterprise University Portal
              </h2>
              <p className="text-sm text-blue-100/80 leading-relaxed">
                Access your personalized dashboard, live attendance records, course materials, exam schedules, and AI campus assistant.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-blue-200">
            <span>Powered by Anthropic Claude</span>
            <span>v2.4 Enterprise</span>
          </div>
        </div>

        {/* Right Side: Login Form & Role Persona Selector */}
        <div className="p-8 lg:p-12 bg-slate-900/90 text-white flex flex-col justify-center">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white">Sign In to Your Account</h3>
            <p className="text-xs text-slate-400 mt-1">Select a role persona or enter your campus credentials.</p>
          </div>

          {/* Quick Role Persona Pills */}
          <div className="mb-6">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Select Demo Persona
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { role: "Student", icon: BookOpen, label: "Student" },
                { role: "Faculty", icon: UserCheck, label: "Faculty" },
                { role: "Admin", icon: Shield, label: "Admin" },
                { role: "Placement", icon: Briefcase, label: "Placement" },
              ].map((r) => {
                const Icon = r.icon;
                const isSelected = selectedRole === r.role;
                return (
                  <button
                    key={r.role}
                    type="button"
                    onClick={() => handleRoleQuickSelect(r.role)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-semibold border transition-all ${
                      isSelected
                        ? "bg-blue-600/20 border-blue-500 text-blue-400 shadow-md"
                        : "bg-slate-800/60 border-slate-700/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{r.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Campus Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/95 text-xs text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300 block">
                  Password
                </label>
                <Link to="/forgot-password" className="text-[11px] font-bold text-blue-400 hover:underline">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/95 text-xs text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              variant="gradient"
              fullWidth
              size="md"
              icon={ArrowRight}
              iconPosition="right"
            >
              Sign In as {selectedRole}
            </Button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-400 border-t border-slate-800 pt-4">
            Don't have an account?{" "}
            <Link to="/register" className="font-bold text-blue-400 hover:underline">
              Create Campus Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

