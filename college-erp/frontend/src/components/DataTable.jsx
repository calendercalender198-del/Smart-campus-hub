import React, { useState, useMemo } from "react";
import { Search, Filter, Download, ChevronLeft, ChevronRight, MoreVertical, Trash2, Edit } from "lucide-react";

export default function DataTable({ 
  data = [], 
  columns = [], 
  subTypes = [],
  onDelete, 
  onEdit, 
  title = "Module Records",
  onNewRecord
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubtype, setSelectedSubtype] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  // Filter logic
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchesSearch = JSON.stringify(item).toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSubtype = selectedSubtype === "all" || item.type === selectedSubtype;
      return matchesSearch && matchesSubtype;
    });
  }, [data, searchTerm, selectedSubtype]);

  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage]);

  const exportCSV = () => {
    if (data.length === 0) return;
    const headers = Object.keys(data[0]).join(",");
    const rows = data.map((d) => Object.values(d).map((v) => `"${JSON.stringify(v).replace(/"/g, '""')}"`).join(","));
    const blob = new Blob([[headers, ...rows].join("\n")], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, "_")}_export.csv`;
    a.click();
  };

  return (
    <div className="glass-card rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xl overflow-hidden">
      {/* Header Actions */}
      <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            {title}
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
              {filteredData.length} entries
            </span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage records with live search, sorting, and data export.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              placeholder="Search records..."
              className="w-full pl-9 pr-3 py-2 rounded-xl glass-input text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
            />
          </div>

          {/* Subtype Filter */}
          {subTypes.length > 0 && (
            <div className="relative">
              <select
                value={selectedSubtype}
                onChange={(e) => { setSelectedSubtype(e.target.value); setCurrentPage(1); }}
                className="px-3 py-2 rounded-xl glass-input text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                {subTypes.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          )}

          {/* Export CSV */}
          <button
            onClick={exportCSV}
            className="p-2.5 rounded-xl glass-card hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            title="Export CSV"
          >
            <Download className="w-4 h-4" />
          </button>

          {/* Add Record Trigger */}
          {onNewRecord && (
            <button
              onClick={onNewRecord}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-lg shadow-blue-500/25 hover:scale-105 transition-transform"
            >
              + Create Record
            </button>
          )}
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
          <thead className="bg-slate-100/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 uppercase font-bold text-[11px] border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Details / Content</th>
              <th className="px-5 py-3">Created Date</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-10 text-center text-slate-400">
                  No records match your criteria.
                </td>
              </tr>
            ) : (
              paginatedData.map((row) => (
                <tr key={row._id || row.id} className="hover:bg-blue-50/40 dark:hover:bg-slate-800/40 transition-colors group">
                  <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-white">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 font-bold">
                      {row.type || "General"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 max-w-xs truncate">
                    {row.data ? (
                      <div className="space-y-0.5">
                        {Object.entries(row.data).map(([k, v]) => (
                          <div key={k} className="truncate">
                            <span className="font-semibold text-slate-500 capitalize">{k}:</span> {String(v)}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-slate-400">No data payload</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-slate-400">
                    {row.createdAt ? new Date(row.createdAt).toLocaleDateString() : "Just now"}
                  </td>
                  <td className="px-5 py-3.5 text-right space-x-1">
                    {onDelete && (
                      <button
                        onClick={() => onDelete(row._id || row.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                        title="Delete Record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Responsive Cards */}
      <div className="md:hidden divide-y divide-slate-200 dark:divide-slate-800">
        {paginatedData.length === 0 ? (
          <div className="p-6 text-center text-slate-400 text-xs">
            No records found.
          </div>
        ) : (
          paginatedData.map((row) => (
            <div key={row._id || row.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold text-xs">
                  {row.type}
                </span>
                {onDelete && (
                  <button
                    onClick={() => onDelete(row._id || row.id)}
                    className="p-1 text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
                {row.data && Object.entries(row.data).map(([k, v]) => (
                  <div key={k}>
                    <span className="font-semibold text-slate-500 capitalize">{k}:</span> {String(v)}
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination Bar */}
      <div className="p-4 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
        <div>
          Showing page <span className="font-bold text-slate-800 dark:text-slate-200">{currentPage}</span> of <span className="font-bold text-slate-800 dark:text-slate-200">{totalPages}</span>
        </div>
        <div className="flex gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="p-2 rounded-xl glass-card disabled:opacity-40 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="p-2 rounded-xl glass-card disabled:opacity-40 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
