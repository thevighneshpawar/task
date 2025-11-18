import React, { useEffect, useMemo, useState } from "react";
import { Toolbar, type ToolbarState } from "../../components/Toolbar";
import { ProductCard } from "../../components/ProductCard";
import { Pagination } from "../../components/Pagination";
import { useDebounce } from "../../hooks/useDebounce";
import { useProducts } from "../../hooks/useProducts";
import { getProducts } from "../../api/product";
import type { Product } from "../../types";
import { SkeletonCard } from "../../components/SkeletonCard";

export const ProductList: React.FC = () => {
  const [page, setPage] = useState<number>(1);
  const [limit] = useState<number>(8);
  const [toolbar, setToolbar] = useState<ToolbarState>({});

  const debouncedQ = useDebounce(toolbar.query ?? "", 400);

  const params = useMemo(() => {
    return {
      query: debouncedQ || undefined,
      category: toolbar.category,
      page,
      limit,
      sort: toolbar.sort,
    };
  }, [page, limit, debouncedQ, toolbar.category, toolbar.sort]);

  const { data, loading, error } = useProducts(params);

  const [categories, setCategories] = useState<string[]>([]);
  useEffect(() => {
    let mounted = true;
    getProducts({ page: 1, limit: 100 })
      .then((res) => {
        if (!mounted) return;
        const cats = Array.from(
          new Set(res.items.map((i: Product) => i.category))
        );
        setCategories(cats);
      })
      .catch(() => {
        // ignore
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    setPage(1);
  }, [toolbar.category, toolbar.sort, toolbar.query]);

  const handleToolbarChange = (next: ToolbarState) => setToolbar(next);

  return (
    // top of return: hero / toolbar area
    <section
      aria-labelledby="products-heading"
      className="p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1
            id="products-heading"
            className="text-3xl font-extrabold tracking-tight"
          >
            Products
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Browse, search and filter products — clean listings with smart
            controls.
          </p>
        </div>
        {/* optional action: add product button */}
        <div>
          <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white shadow hover:bg-indigo-700">
            Wow Deals
          </button>
        </div>
      </div>

      <div className="mb-6">
        <Toolbar
          categories={categories}
          value={toolbar}
          onChange={handleToolbarChange}
        />
      </div>

      {/* Loading skeletons */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: limit }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* actual grid */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.items.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
            />
          ))}
        </div>
      )}

      {/* bottom controls */}
      <div className="mt-8 flex items-center justify-between">
        {data && (
          <Pagination
            page={data.page}
            limit={data.limit}
            total={data.total}
            onChange={(next) => {
              if (next < 1) return;
              setPage(next);
            }}
          />
        )}
      </div>
    </section>
  );
};
