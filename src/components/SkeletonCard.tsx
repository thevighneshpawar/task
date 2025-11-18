import React from "react";

export const SkeletonCard: React.FC = () => (
  <div className="animate-pulse bg-white border rounded-2xl p-4 shadow-sm">
    <div className="flex gap-4">
      <div className="w-20 h-20 rounded-xl bg-slate-200" />
      <div className="flex-1">
        <div className="h-4 bg-slate-200 rounded w-3/5 mb-3" />
        <div className="h-3 bg-slate-200 rounded w-2/5 mb-4" />
        <div className="flex gap-2">
          <div className="h-8 w-20 bg-slate-200 rounded-full" />
          <div className="h-8 w-28 bg-slate-200 rounded-full" />
        </div>
      </div>
    </div>
  </div>
);
