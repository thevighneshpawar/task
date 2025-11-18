import React, { FormEvent, useRef, useState } from "react";
import { Search, X, ChevronDown } from "lucide-react";

export type ToolbarState = {
  query?: string;
  category?: string;
  sort?: string;
};

type Props = {
  categories: string[];
  value: ToolbarState;
  onChange: (next: ToolbarState) => void;
};

export const Toolbar: React.FC<Props> = ({ categories, value, onChange }) => {
  const [sortOpen, setSortOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  const handleClearSearch = () => {
    onChange({ ...value, query: undefined });
    // restore focus for faster typing
    inputRef.current?.focus();
  };

  const handleSortChange = (val?: string) => {
    onChange({ ...value, sort: val || undefined });
    setSortOpen(false);
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Product search"
        className="flex flex-col sm:flex-row gap-3 items-start sm:items-center"
      >
        <div className="relative flex-1 w-full">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={16}
            aria-hidden
          />
          <input
            ref={inputRef}
            id="search"
            name="search"
            type="search"
            placeholder="Search products by name..."
            value={value.query ?? ""}
            onChange={(e) => onChange({ ...value, query: e.target.value })}
            className="search-input w-full pl-10 pr-12 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-100"
            aria-label="Search products"
          />
          {value.query && (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* SORT */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="hidden sm:flex items-center gap-2">
            <label
              htmlFor="sort"
              className="text-sm text-slate-600"
            >
              Sort
            </label>
            <select
              id="sort"
              value={value.sort ?? ""}
              onChange={(e) => handleSortChange(e.target.value || undefined)}
              className="px-3 py-2 border rounded-xl bg-white shadow-sm text-sm"
              aria-label="Sort products"
            >
              <option value="">Default</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="name_asc">Name: A → Z</option>
              <option value="name_desc">Name: Z → A</option>
            </select>
          </div>

          <div className="sm:hidden relative">
            <button
              type="button"
              onClick={() => setSortOpen((s) => !s)}
              aria-haspopup="menu"
              aria-expanded={sortOpen}
              aria-controls="mobile-sort"
              className="inline-flex items-center gap-2 px-3 py-2 border rounded-xl bg-white text-sm"
            >
              <span className="text-sm text-slate-700">Sort</span>
              <ChevronDown size={14} />
            </button>

            {sortOpen && (
              <div
                id="mobile-sort"
                role="menu"
                aria-label="Sort options"
                className="absolute left-0 mt-2 w-56 bg-white border border-slate-200 rounded-md shadow-sm z-20"
              >
                <button
                  role="menuitem"
                  onClick={() => handleSortChange(undefined)}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50"
                >
                  Default
                </button>
                <button
                  role="menuitem"
                  onClick={() => handleSortChange("price_asc")}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50"
                >
                  Price: Low → High
                </button>
                <button
                  role="menuitem"
                  onClick={() => handleSortChange("price_desc")}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50"
                >
                  Price: High → Low
                </button>
                <button
                  role="menuitem"
                  onClick={() => handleSortChange("name_asc")}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50"
                >
                  Name: A → Z
                </button>
                <button
                  role="menuitem"
                  onClick={() => handleSortChange("name_desc")}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-slate-50"
                >
                  Name: Z → A
                </button>
              </div>
            )}
          </div>
        </div>
      </form>

      <div
        className="mt-3 flex gap-2 flex-wrap"
        role="list"
        aria-label="Category filters"
      >
        <button
          onClick={() => onChange({ ...value, category: undefined })}
          className={`px-3 py-1 rounded-full text-sm ${
            !value.category
              ? "bg-indigo-600 text-white"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          All
        </button>

        {categories.map((c) => {
          const active = value.category === c;
          return (
            <button
              role="listitem"
              key={c}
              onClick={() =>
                onChange({ ...value, category: active ? undefined : c })
              }
              className={`px-3 py-1 rounded-full text-sm ${
                active
                  ? "bg-indigo-600 text-white shadow"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>
    </div>
  );
};
