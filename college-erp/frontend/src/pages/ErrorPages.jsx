import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldAlert, AlertTriangle, RefreshCw, Home, Sparkles, WifiOff, Wrench } from "lucide-react";
import Button from "../components/Button";

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="w-20 h-20 rounded-3xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-6 border border-blue-500/30">
        <Sparkles className="w-10 h-10 animate-spin-slow" />
      </div>
      <h1 className="text-6xl font-black font-mono text-blue-500 tracking-tight">404</h1>
      <h2 className="text-2xl font-bold mt-2">Campus Route Not Found</h2>
      <p className="text-xs text-slate-400 max-w-md mt-2 leading-relaxed">
        The requested university portal URL does not exist or has been moved to another department catalog.
      </p>
      <div className="mt-6 flex gap-3">
        <Button variant="outline" size="md" icon={Home} onClick={() => navigate("/")}>
          Campus Landing
        </Button>
        <Button variant="gradient" size="md" onClick={() => navigate("/dashboard")}>
          Return to Dashboard
        </Button>
      </div>
    </div>
  );
}

export function ForbiddenPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="w-20 h-20 rounded-3xl bg-rose-600/20 text-rose-400 flex items-center justify-center mb-6 border border-rose-500/30">
        <ShieldAlert className="w-10 h-10" />
      </div>
      <h1 className="text-6xl font-black font-mono text-rose-500 tracking-tight">403</h1>
      <h2 className="text-2xl font-bold mt-2">Access Restricted</h2>
      <p className="text-xs text-slate-400 max-w-md mt-2 leading-relaxed">
        You do not have the required administrator security clearance to view this campus record persona.
      </p>
      <div className="mt-6 flex gap-3">
        <Button variant="secondary" size="md" onClick={() => navigate(-1)}>
          Go Back
        </Button>
        <Button variant="gradient" size="md" onClick={() => navigate("/dashboard")}>
          My Dashboard
        </Button>
      </div>
    </div>
  );
}

export function MaintenancePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="w-20 h-20 rounded-3xl bg-amber-600/20 text-amber-400 flex items-center justify-center mb-6 border border-amber-500/30 animate-pulse">
        <Wrench className="w-10 h-10" />
      </div>
      <h1 className="text-3xl font-extrabold tracking-tight">Scheduled Campus System Maintenance</h1>
      <p className="text-xs text-slate-400 max-w-md mt-2 leading-relaxed">
        Smart Campus Hub servers are currently upgrading to infrastructure v2.4. Systems will resume normal operations at 11:00 PM EST.
      </p>
      <div className="mt-6">
        <Button variant="outline" size="md" icon={RefreshCw} onClick={() => window.location.reload()}>
          Check System Status
        </Button>
      </div>
    </div>
  );
}
