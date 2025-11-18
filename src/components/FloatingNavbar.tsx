import React from "react";
import { Link } from "react-router-dom";
import { Search, Plus } from "lucide-react"; // optional - replace with SVG if you don't want dependency

type Props = {
  onAdd?: () => void;
};

export const FloatingNavbar: React.FC<Props> = ({ onAdd }) => {
  return (
    <nav
      aria-label="Primary"
      className="
        fixed top-4 left-0 right-0 pointer-events-auto
        flex justify-center z-50
        px-4
      "
    >
      <div
        className="
          w-full max-w-6xl
          rounded-2xl
          bg-white/90
          border border-slate-200
          backdrop-blur-sm
          px-4 py-3
          flex items-center gap-4
          shadow-sm
          transition-all
        "
        role="navigation"
      >
        {/* Left: Brand */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <Link
            to="/"
            aria-label="Home"
            className="text-lg font-semibold text-slate-900 tracking-tight hover:text-indigo-600 transition-colors"
          >
            Listings Manager
          </Link>

          {/* Search (compact) */}
          {/* <div className="relative ml-2 flex-1 max-w-md">
            <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
              <Search size={16} />
            </span>

            <input
              aria-label="Search products"
              placeholder="Search products..."
              className="
                w-full pl-10 pr-3 py-2 rounded-lg text-sm
                border border-slate-100
                bg-white
                focus:outline-none focus:ring-2 focus:ring-indigo-100
                transition
              "
            />
          </div> */}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          {/* <button
            type="button"
            onClick={onAdd}
            className="
              inline-flex items-center gap-2 px-3 py-1.5
              bg-indigo-50 text-indigo-700
              border border-indigo-100
              rounded-lg text-sm font-medium
              hover:bg-indigo-100
              focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200
              transition
            "
            aria-label="Add product"
          >
            <Plus size={14} />
            <span className="hidden sm:inline">Add</span>
          </button> */}

          <Link
            to="/profile"
            aria-label="Profile"
            className="
              w-9 h-9 rounded-lg flex items-center justify-center
              border border-slate-100 bg-white text-slate-700
              hover:bg-slate-50
              focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-100
              transition
            "
          >
            {/* Avatar placeholder */}
            <span className="text-sm font-medium select-none">VP</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default FloatingNavbar;
