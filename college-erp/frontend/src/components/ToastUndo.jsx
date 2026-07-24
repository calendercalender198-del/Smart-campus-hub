import React, { useEffect, useState } from "react";
import { RotateCcw, CheckCircle, X } from "lucide-react";

export default function ToastUndo({ message, onUndo, onClose, durationSeconds = 5 }) {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);

  useEffect(() => {
    if (timeLeft <= 0) {
      onClose();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4 px-5 py-3.5 rounded-2xl glass-card border border-blue-500/40 bg-slate-900/90 text-white shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
      <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
        <CheckCircle className="w-4 h-4" />
        <span>{message}</span>
      </div>

      <div className="flex items-center gap-2 border-l border-slate-700 pl-4">
        <button
          onClick={() => {
            onUndo();
            onClose();
          }}
          className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-md shadow-blue-500/20"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Undo ({timeLeft}s)
        </button>
        <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
