import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, X, Send, Bot, ArrowRight, BookOpen, CheckCircle, Lightbulb } from "lucide-react";

export default function AIAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I am your Smart Campus AI Copilot. How can I help you today with your courses, attendance, or upcoming exams?"
    }
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");

    // Instant smart response simulation
    setTimeout(() => {
      let reply = "Based on your current academic profile, your CGPA is 3.89 with 94.2% attendance across CSE courses. Keep up the great work!";
      if (userMsg.toLowerCase().includes("attendance")) {
        reply = "Your overall attendance is 94.2%. You can safely miss 2 elective lectures without falling below the 85% requirement threshold.";
      } else if (userMsg.toLowerCase().includes("exam") || userMsg.toLowerCase().includes("study")) {
        reply = "For your upcoming Deep Learning & Neural Networks exams next week, I recommend focusing 40% time on Backpropagation algorithms and 30% on Convolutional layers.";
      }
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white font-bold text-xs shadow-2xl shadow-purple-500/30 hover:scale-105 transition-all group"
        >
          <Sparkles className="w-4 h-4 animate-spin-slow group-hover:scale-125 transition-transform" />
          <span>Ask AI Assistant</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </button>
      )}

      {/* Floating Popup Window */}
      {isOpen && (
        <div className="w-80 sm:w-96 glass-card rounded-2xl shadow-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden flex flex-col h-[480px] animate-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="p-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-white/20">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold">Campus AI Assistant</h4>
                <p className="text-[10px] text-purple-200">Powered by Anthropic Claude</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Link
                to="/dashboard/ai-features/chat"
                className="p-1 text-white/80 hover:text-white text-[10px] underline font-medium mr-1"
                onClick={() => setIsOpen(false)}
              >
                Full Screen
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/20 text-white/80 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Suggestions Chips */}
          <div className="p-2 bg-purple-50/60 dark:bg-purple-950/20 border-b border-purple-100 dark:border-purple-900/30 flex gap-1.5 overflow-x-auto text-[10px]">
            <button
              onClick={() => { setInput("Can I skip tomorrow's lecture?"); }}
              className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-semibold whitespace-nowrap hover:bg-purple-100 transition-colors"
            >
              📊 Attendance Margin
            </button>
            <button
              onClick={() => { setInput("Give me a study plan for exams"); }}
              className="px-2 py-1 rounded-lg bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold whitespace-nowrap hover:bg-indigo-100 transition-colors"
            >
              📝 Exam Study Plan
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-3 overflow-y-auto space-y-2.5 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "assistant" && (
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`p-2.5 rounded-2xl max-w-[80%] leading-relaxed ${
                    m.role === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 rounded-bl-none"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask AI anything..."
              className="flex-1 px-3 py-2 rounded-xl glass-input text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
            />
            <button
              onClick={handleSend}
              className="p-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white shadow-md transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
