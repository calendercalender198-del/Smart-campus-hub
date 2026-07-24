import React, { useState } from "react";
import { Shield, Users, Building, Lock, FileText, Send, CheckCircle, AlertTriangle, Plus, Search, Filter, Trash2 } from "lucide-react";
import Button from "../components/Button";
import ConfirmModal from "../components/ConfirmModal";
import ToastUndo from "../components/ToastUndo";
import { exportToCSV } from "../utils/exportUtils";

export default function AdminConsolePage() {
  const [activeTab, setActiveTab] = useState("users");
  const [searchQuery, setSearchQuery] = useState("");
  const [announcementText, setAnnouncementText] = useState("");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [undoToast, setUndoToast] = useState(null);

  const [usersList, setUsersList] = useState([
    { id: "USR-101", name: "Alex Rivera", email: "alex.rivera@university.edu", role: "Student", department: "Computer Science", status: "Active" },
    { id: "USR-102", name: "Dr. Evelyn Vance", email: "evelyn.vance@university.edu", role: "Faculty", department: "AI & Data Science", status: "Active" },
    { id: "USR-103", name: "Marcus Thorne", email: "marcus.t@university.edu", role: "Placement Officer", department: "Corporate Relations", status: "Active" },
    { id: "USR-104", name: "Prof. V. Sharma", email: "v.sharma@university.edu", role: "Hostel Warden", department: "Residence Block B", status: "Active" },
  ]);

  const auditLogs = [
    { id: 1, action: "Faculty Updated Attendance", user: "Dr. Evelyn Vance", ip: "192.168.1.45", time: "10 mins ago" },
    { id: 2, action: "Finance Generated Tax Receipt #REC-994", user: "Finance Admin", ip: "192.168.1.12", time: "25 mins ago" },
    { id: 3, action: "Placement Officer Created Drive 'Google Cloud Labs'", user: "Marcus Thorne", ip: "192.168.1.88", time: "1 hour ago" },
    { id: 4, action: "Student Changed Password", user: "Alex Rivera", ip: "192.168.1.102", time: "3 hours ago" },
  ];

  const handleDeleteUser = (user) => {
    setSelectedUser(user);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (!selectedUser) return;
    const removed = selectedUser;
    setUsersList(usersList.filter((u) => u.id !== removed.id));
    setUndoToast({
      message: `User ${removed.name} deleted`,
      item: removed,
    });
  };

  const handleUndo = () => {
    if (undoToast && undoToast.item) {
      setUsersList([undoToast.item, ...usersList]);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Admin Banner */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white shadow-2xl border border-purple-500/30 relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-xs font-semibold backdrop-blur-md mb-2 text-purple-300 border border-purple-500/30">
              <Shield className="w-3.5 h-3.5" /> Super Administrator Console
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">Campus Control & Governance</h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Manage system users, role permission matrix, audit logs, and system announcements.
            </p>
          </div>

          <Button variant="outline" size="sm" onClick={() => exportToCSV("System_Users", usersList)}>
            Export Users CSV
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto">
        {[
          { id: "users", label: "User Roster Management", icon: Users },
          { id: "announcement", label: "Broadcast Center", icon: Send },
          { id: "audit", label: "Security Audit Logs", icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all flex-shrink-0 ${
                activeTab === tab.id
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-500/25"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {activeTab === "users" && (
        <div className="glass-card p-6 rounded-3xl space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Registered System Users</h3>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search user..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl glass-input border border-slate-200 dark:border-slate-800"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800/60 text-slate-500 font-bold uppercase">
                <tr>
                  <th className="p-3 rounded-l-xl">ID</th>
                  <th className="p-3">User Name</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 rounded-r-xl text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {usersList
                  .filter((u) => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.role.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="p-3 font-mono font-semibold text-slate-400">{u.id}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-white">{u.name}</td>
                      <td className="p-3 font-semibold text-purple-600 dark:text-purple-400">{u.role}</td>
                      <td className="p-3 text-slate-500">{u.department}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-bold text-[10px]">{u.status}</span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleDeleteUser(u)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "announcement" && (
        <div className="glass-card p-6 rounded-3xl max-w-2xl space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Broadcast System Announcement</h3>
          <p className="text-xs text-slate-500">Send instant real-time Socket.IO notifications to all active students & faculty.</p>
          <textarea
            rows={4}
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
            placeholder="Type campus broadcast message..."
            className="w-full p-3 rounded-2xl glass-input text-xs text-slate-900 dark:text-white"
          />
          <Button
            variant="gradient"
            size="md"
            icon={Send}
            onClick={() => {
              alert("Broadcast notification sent across Socket.IO server!");
              setAnnouncementText("");
            }}
          >
            Broadcast Announcement
          </Button>
        </div>
      )}

      {activeTab === "audit" && (
        <div className="glass-card p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Security Audit Log Timeline</h3>
          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-3.5 rounded-2xl glass-panel flex items-center justify-between border-l-4 border-l-purple-500">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{log.action}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">By: {log.user} • IP: {log.ip}</div>
                </div>
                <div className="text-[11px] font-mono text-slate-400">{log.time}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Delete User Record"
        message={`Are you sure you want to delete user ${selectedUser?.name}?`}
      />

      {/* Undo Toast */}
      {undoToast && (
        <ToastUndo
          message={undoToast.message}
          onUndo={handleUndo}
          onClose={() => setUndoToast(null)}
        />
      )}
    </div>
  );
}
