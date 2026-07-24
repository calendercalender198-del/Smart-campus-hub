import React, { useState } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Clock, Tag, MapPin, X } from "lucide-react";
import Button from "./Button";

const INITIAL_EVENTS = [
  { id: 1, title: "Mid-Term Deep Learning Exam", date: "2026-07-27", time: "10:00 AM", type: "Exam", location: "Lab 402", color: "bg-rose-500/10 text-rose-600 border-rose-500/30" },
  { id: 2, title: "Google Campus Placement Drive", date: "2026-07-29", time: "09:00 AM", type: "Placement", location: "Main Auditorium", color: "bg-amber-500/10 text-amber-600 border-amber-500/30" },
  { id: 3, title: "AI Research Workshop & Hackathon", date: "2026-07-31", time: "02:00 PM", type: "Workshop", location: "Innovation Hub", color: "bg-purple-500/10 text-purple-600 border-purple-500/30" },
  { id: 4, title: "Independence Day Campus Holiday", date: "2026-08-15", time: "All Day", type: "Holiday", location: "Campus Ground", color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30" },
];

export default function CalendarView() {
  const [currentMonth, setCurrentMonth] = useState("July 2026");
  const [viewMode, setViewMode] = useState("month"); // month | week | list
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", date: "2026-07-28", time: "10:00 AM", type: "Assignment", location: "Room 101" });

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!newEvent.title.trim()) return;
    const colors = {
      Exam: "bg-rose-500/10 text-rose-600 border-rose-500/30",
      Placement: "bg-amber-500/10 text-amber-600 border-amber-500/30",
      Workshop: "bg-purple-500/10 text-purple-600 border-purple-500/30",
      Holiday: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
      Assignment: "bg-blue-500/10 text-blue-600 border-blue-500/30"
    };

    const item = {
      id: Date.now(),
      ...newEvent,
      color: colors[newEvent.type] || colors.Assignment
    };
    setEvents([...events, item]);
    setIsAddModalOpen(false);
    setNewEvent({ title: "", date: "2026-07-28", time: "10:00 AM", type: "Assignment", location: "Room 101" });
  };

  return (
    <div className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-6">
      {/* Calendar Header & View Switchers */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-blue-500" /> Smart Campus Calendar
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Exams, placement drives, workshops, and holidays</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-slate-800/60 p-1 rounded-xl text-xs font-semibold">
            {["month", "week", "list"].map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1.5 rounded-lg capitalize transition-all ${
                  viewMode === mode
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="sm"
            icon={Plus}
            onClick={() => setIsAddModalOpen(true)}
          >
            Add Event
          </Button>
        </div>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between bg-slate-100/50 dark:bg-slate-900/40 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
        <button
          onClick={() => setCurrentMonth("June 2026")}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">{currentMonth}</span>
        <button
          onClick={() => setCurrentMonth("August 2026")}
          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* View Modes */}
      {viewMode === "month" && (
        <div className="grid grid-cols-7 gap-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="text-center text-[11px] font-extrabold uppercase text-slate-400 py-1">
              {day}
            </div>
          ))}

          {/* Empty offset days */}
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={`offset-${i}`} className="h-20 sm:h-24 rounded-2xl bg-slate-100/30 dark:bg-slate-900/20 opacity-30" />
          ))}

          {/* Month Days Grid */}
          {daysInMonth.map((day) => {
            const dayStr = `2026-07-${day < 10 ? `0${day}` : day}`;
            const dayEvents = events.filter((e) => e.date === dayStr);
            const isToday = day === 24;

            return (
              <div
                key={day}
                className={`h-20 sm:h-24 p-1.5 rounded-2xl border transition-all flex flex-col justify-between overflow-hidden ${
                  isToday
                    ? "bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 ring-2 ring-blue-500/30"
                    : "bg-slate-50/40 dark:bg-slate-800/30 border-slate-200/60 dark:border-slate-800/60 hover:border-blue-500/40"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className={`text-xs font-bold font-mono px-1.5 py-0.5 rounded-md ${
                    isToday ? "bg-blue-600 text-white" : "text-slate-700 dark:text-slate-300"
                  }`}>
                    {day}
                  </span>
                  {dayEvents.length > 0 && (
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                  )}
                </div>

                <div className="space-y-1 overflow-y-auto max-h-14">
                  {dayEvents.map((evt) => (
                    <div
                      key={evt.id}
                      onClick={() => setSelectedEvent(evt)}
                      className={`text-[10px] font-semibold p-1 rounded-md border truncate cursor-pointer transition-transform hover:scale-105 ${evt.color}`}
                      title={evt.title}
                    >
                      {evt.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {viewMode === "list" && (
        <div className="space-y-3">
          {events.map((evt) => (
            <div
              key={evt.id}
              onClick={() => setSelectedEvent(evt)}
              className={`p-4 rounded-2xl glass-panel flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-l-4 cursor-pointer hover:scale-[1.01] transition-transform ${evt.color}`}
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/40 dark:bg-black/30">
                  {evt.type}
                </span>
                <h4 className="text-sm font-bold mt-1 text-slate-900 dark:text-white">{evt.title}</h4>
                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {evt.date} · {evt.time}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {evt.location}</span>
                </div>
              </div>
              <Button size="sm" variant="outline">View Event</Button>
            </div>
          ))}
        </div>
      )}

      {/* Add Event Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md glass-card rounded-3xl p-6 shadow-2xl space-y-4 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Create Campus Event</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleAddEvent} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">Event Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mid-term Exam or Guest Lecture"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl glass-input text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">Date</label>
                  <input
                    type="date"
                    required
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl glass-input text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">Category</label>
                  <select
                    value={newEvent.type}
                    onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl glass-input text-slate-900 dark:text-white"
                  >
                    <option value="Exam">Exam</option>
                    <option value="Placement">Placement Drive</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Assignment">Assignment</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">Time</label>
                  <input
                    type="text"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl glass-input text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">Location</label>
                  <input
                    type="text"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl glass-input text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                <Button variant="gradient" type="submit">Save Event</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Selected Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-sm glass-card rounded-3xl p-6 shadow-2xl space-y-4 border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${selectedEvent.color}`}>
                {selectedEvent.type}
              </span>
              <button onClick={() => setSelectedEvent(null)} className="p-1 text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{selectedEvent.title}</h3>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-blue-500" /> {selectedEvent.date} · {selectedEvent.time}</div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-500" /> Location: {selectedEvent.location}</div>
            </div>
            <Button fullWidth variant="primary" onClick={() => setSelectedEvent(null)}>Close Details</Button>
          </div>
        </div>
      )}
    </div>
  );
}
