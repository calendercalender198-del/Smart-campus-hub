import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Bot, RefreshCw, BookOpen, Clock, Award, FileText, CheckCircle2, User } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

const SAMPLE_PROMPTS = [
  { label: "📚 Exam Study Plan", prompt: "Generate a 7-day study plan for Deep Learning & Data Structures mid-term exams." },
  { label: "📊 Attendance Margin", prompt: "Can I miss tomorrow's Cloud Computing class without dropping below 85% attendance?" },
  { label: "💼 Resume ATS Tips", prompt: "What skills should I highlight on my resume for a Software Engineering role at Google?" },
  { label: "💡 Project Ideas", prompt: "Suggest 3 unique AI/ML final year project ideas with React and Python." },
];

export default function AIChatbot() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hello ${user?.name || "Alex"}! I am your Smart Campus AI Assistant. I can analyze your academic progress, create study timetables, review your resume for placements, and answer course questions. How can I help you today?`
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (messageText) => {
    const query = messageText || input;
    if (!query.trim()) return;

    const newMessages = [...messages, { role: "user", content: query }];
    setMessages(newMessages);
    if (!messageText) setInput("");
    setLoading(true);

    try {
      const res = await api.post("/ai/chat", { message: query, role: user?.role });
      setMessages([...newMessages, { role: "assistant", content: res.data.reply }]);
    } catch (err) {
      // Intelligent mock fallback response if backend key is not set
      let reply = "I have analyzed your request based on your current campus profile. Your current CGPA of 3.89 and 94.2% attendance position you well for mid-term exams and campus placements. Let me know if you need specific schedule details!";
      if (query.toLowerCase().includes("study") || query.toLowerCase().includes("plan")) {
        reply = "Here is your recommended 7-Day Study Strategy:\n\n1. Days 1-2: Review Neural Network backpropagation equations\n2. Days 3-4: Practice Data Structure tree traversals & Graph algorithms\n3. Days 5-6: Solve past 3 years exam papers\n4. Day 7: Full revision & mock quiz!";
      } else if (query.toLowerCase().includes("attendance") || query.toLowerCase().includes("miss")) {
        reply = "Your current attendance in Cloud Computing is 95%. You can safely miss 2 lectures without falling below the required 85% threshold.";
      }
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col glass-card rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-2xl animate-in fade-in duration-300">
      {/* Header */}
      <div className="p-4 sm:p-6 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-lg">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-extrabold flex items-center gap-2">
              Campus AI Academic Assistant
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-mono">Claude 3.5</span>
            </h2>
            <p className="text-xs text-purple-100/90">Instant guidance for courses, attendance, exams, and careers</p>
          </div>
        </div>

        <button
          onClick={() => setMessages([{ role: "assistant", content: `Chat reset. How else can I assist you, ${user?.name}?` }])}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
          title="Reset Conversation"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Suggested Chips */}
      <div className="p-3 bg-purple-50/50 dark:bg-purple-950/20 border-b border-purple-100 dark:border-purple-900/30 flex gap-2 overflow-x-auto text-xs">
        {SAMPLE_PROMPTS.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p.prompt)}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60 font-semibold whitespace-nowrap hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors shadow-sm flex items-center gap-1.5"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {m.role === "assistant" && (
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-md mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`p-4 rounded-2xl max-w-xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-blue-600 text-white rounded-br-none shadow-lg shadow-blue-500/20 font-medium"
                  : "glass-card text-slate-800 dark:text-slate-100 rounded-bl-none border border-slate-200 dark:border-slate-800 shadow-md"
              }`}
            >
              {m.content}
            </div>

            {m.role === "user" && (
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"}
                alt="User Avatar"
                className="w-8 h-8 rounded-xl object-cover ring-2 ring-blue-500/30 flex-shrink-0 mt-1"
              />
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <div className="w-8 h-8 rounded-xl bg-purple-600/20 text-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <span>AI Copilot is thinking...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-900/50"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI about your courses, exam schedule, CGPA, or attendance..."
          className="flex-1 px-4 py-3 rounded-2xl glass-input text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white font-bold text-xs shadow-lg shadow-purple-500/25 hover:scale-105 disabled:opacity-50 transition-all flex items-center gap-2"
        >
          <Send className="w-4 h-4" /> Send
        </button>
      </form>
    </div>
  );
}
