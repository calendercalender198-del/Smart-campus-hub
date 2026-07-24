import React from "react";

export function Skeleton({ className = "", variant = "rectangular" }) {
  const variantStyles = {
    circular: "rounded-full",
    rectangular: "rounded-xl",
    text: "rounded h-4 w-full"
  };

  return (
    <div
      className={`
        bg-slate-200/80 dark:bg-slate-800/80 animate-shimmer relative overflow-hidden
        ${variantStyles[variant]}
        ${className}
      `}
    />
  );
}

export function StatCardSkeleton() {
  return (
    <div className="glass-card p-5 rounded-3xl space-y-3">
      <div className="flex justify-between items-center">
        <Skeleton className="w-24 h-4" />
        <Skeleton className="w-10 h-10" variant="circular" />
      </div>
      <Skeleton className="w-32 h-8" />
      <Skeleton className="w-20 h-3" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="glass-card rounded-2xl p-4 space-y-4">
      <div className="flex justify-between">
        <Skeleton className="w-48 h-6" />
        <Skeleton className="w-32 h-6" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 items-center">
          <Skeleton className="w-12 h-6" />
          <Skeleton className="flex-1 h-6" />
          <Skeleton className="w-24 h-6" />
        </div>
      ))}
    </div>
  );
}
