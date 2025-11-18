import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  page: number;
  limit: number;
  total: number;
  onChange: (next: number) => void;
};

export const Pagination: React.FC<Props> = ({
  page,
  limit,
  total,
  onChange,
}) => {
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center gap-3"
      role="navigation"
    >
      <div className="text-sm text-slate-500">
        Showing{" "}
        <span className="font-medium">{Math.min(page * limit, total)}</span> of{" "}
        <span className="font-medium">{total}</span>
      </div>

      <div className="inline-flex items-center gap-1 rounded-full bg-white/70 p-1 border shadow-sm">
        <button
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          className="p-2 rounded-full hover:bg-slate-100 disabled:opacity-50"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>

        <span className="px-3 text-sm font-medium">
          {page} / {totalPages}
        </span>

        <button
          onClick={() => onChange(page + 1)}
          disabled={page >= totalPages}
          className="p-2 rounded-full hover:bg-slate-100 disabled:opacity-50"
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </nav>
  );
};
