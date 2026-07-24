import React, { useState } from "react";
import { BookOpen, Search, Bookmark, Clock, CheckCircle2, AlertCircle, FileText, Download } from "lucide-react";

export default function LibraryCatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const books = [
    { title: "Deep Learning with Python & PyTorch", author: "François Chollet", category: "Artificial Intelligence", isbn: "978-1617294433", available: 4, total: 8, ebook: true },
    { title: "Clean Code: A Handbook of Agile Craftsmanship", author: "Robert C. Martin", category: "Software Engineering", isbn: "978-0132350884", available: 1, total: 5, ebook: true },
    { title: "Operating System Concepts (10th Ed)", author: "Silberschatz & Galvin", category: "Computer Systems", isbn: "978-1118063330", available: 0, total: 6, ebook: false },
    { title: "Introduction to Algorithms (CLRS 4th Ed)", author: "Cormen, Leiserson, Rivest", category: "Algorithms", isbn: "978-0262046305", available: 3, total: 10, ebook: true },
  ];

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-8 -translate-y-8">
          <BookOpen className="w-96 h-96" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md mb-3">
            <BookOpen className="w-4 h-4" /> 120,000+ Volumes & E-Journals
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Central Digital & Print Library</h1>
          <p className="mt-2 text-blue-100 text-sm sm:text-base leading-relaxed">
            Search physical books across central stacks, reserve borrowed titles, read IEEE/ACM digital journals, and check active loans.
          </p>
        </div>
      </div>

      {/* My Active Borrowings Bar */}
      <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">My Borrowed Books & Renewals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">Pattern Recognition & Machine Learning</div>
              <div className="text-xs text-slate-500 mt-0.5">Due: Aug 05, 2026 • Barcode: #LIB-9921</div>
            </div>
            <button className="px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg hover:bg-blue-500/20 transition-colors">
              Renew
            </button>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">Database System Concepts</div>
              <div className="text-xs text-slate-500 mt-0.5">Due: Aug 12, 2026 • Barcode: #LIB-4482</div>
            </div>
            <button className="px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg hover:bg-blue-500/20 transition-colors">
              Renew
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Search & Grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Book Search & Repository</h3>
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search title, author, category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-xl glass-input border border-slate-200 dark:border-slate-800"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {filteredBooks.map((b) => (
            <div key={b.isbn} className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:border-blue-500/50 transition-all">
              <div>
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    {b.category}
                  </span>
                  {b.ebook && (
                    <span className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      <FileText className="w-3 h-3" /> E-Book PDF Available
                    </span>
                  )}
                </div>

                <h4 className="font-bold text-base text-slate-900 dark:text-white mt-3">{b.title}</h4>
                <p className="text-xs text-slate-500 mt-1">Author: {b.author}</p>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">ISBN: {b.isbn}</p>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                <span className={`text-xs font-semibold ${b.available > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                  {b.available > 0 ? `${b.available} of ${b.total} Copies Available` : 'Out of Stock'}
                </span>
                <div className="flex items-center gap-2">
                  {b.ebook && (
                    <button className="px-3 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700 transition-colors flex items-center gap-1">
                      <Download className="w-3.5 h-3.5" /> Read E-Book
                    </button>
                  )}
                  <button className="px-3 py-1.5 glass-card rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    Reserve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
