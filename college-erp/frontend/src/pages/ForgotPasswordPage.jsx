import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Mail, ArrowLeft, CheckCircle2, ShieldAlert } from "lucide-react";
import Button from "../components/Button";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans selection:bg-blue-500 selection:text-white">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/25 via-slate-950 to-slate-950 pointer-events-none" />

      <div className="w-full max-w-md glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl relative z-10 space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/30">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
          </Link>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">Reset Account Password</h1>
          <p className="text-xs text-slate-400">Enter your registered campus email to receive a recovery link</p>
        </div>

        {submitted ? (
          <div className="text-center space-y-4 py-4 animate-in fade-in">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Password Recovery Link Sent</h3>
              <p className="text-xs text-slate-400 mt-1">We sent instructions to <strong>{email}</strong>. Check your inbox and follow the steps.</p>
            </div>
            <Button fullWidth variant="secondary" onClick={() => navigate("/login")}>
              Return to Login
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-300 block mb-1">Campus Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl glass-input text-slate-100 placeholder-slate-500 focus:outline-none"
                />
              </div>
            </div>

            <Button type="submit" variant="gradient" fullWidth size="md">
              Send Reset Link
            </Button>
          </form>
        )}

        <div className="text-center pt-2 border-t border-slate-800 text-xs">
          <Link to="/login" className="inline-flex items-center gap-1 font-bold text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
