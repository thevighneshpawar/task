import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import type { Product } from "../../api/types";
import { getProduct } from "../../api/product";

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    getProduct(id, controller.signal)
      .then((res) => setProduct(res))
      .catch((err) => {
        if ((err as DOMException)?.name === "AbortError") return;
        setError(err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <main className="p-6">
        <div className="animate-pulse max-w-6xl mx-auto space-y-4">
          <div className="h-6 w-48 bg-slate-100 rounded" />
          <div className="h-72 bg-slate-100 rounded-xl" />
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="p-6 flex justify-center">
        <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm max-w-md w-full">
          <p className="text-rose-600 text-sm mb-4">Failed to load product.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-700"
          >
            Retry
          </button>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="p-6 text-center text-slate-600 text-sm">
        Product not found.
      </main>
    );
  }

  return (
    <main className="p-6">
      <div className="max-w-6xl mx-auto">
        {/* Back link */}
        <div className="mb-6">
          <Link
            to="/"
            className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            ← Back to products
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Image Section */}
          <div className="md:col-span-1">
            <div className="w-full h-72 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center">
              <span className="text-6xl font-semibold text-slate-400">
                {product.name.charAt(0).toUpperCase()}
              </span>
            </div>

            {/* Meta Info */}
            <div className="mt-5 space-y-2 text-sm sm:text-base text-slate-600">
              <p>
                <span className="font-medium text-slate-700">Category:</span>{" "}
                {product.category}
              </p>
              <p>
                <span className="font-medium text-slate-700">Status:</span>{" "}
                <span
                  className={
                    product.inStock ? "text-emerald-600" : "text-rose-600"
                  }
                >
                  {product.inStock ? "In stock" : "Out of stock"}
                </span>
              </p>
            </div>
          </div>

          {/* Details Section */}
          <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            {/* Title */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-900 mb-2">
              {product.name}
            </h1>

            <p className="text-sm sm:text-base text-slate-500 mb-4">
              {product.category}
            </p>

            {/* Price + Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4 mt-4 mb-6">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  ₹{product.price.toLocaleString()}
                </p>
                <p className="text-xs sm:text-sm text-slate-500">per unit</p>
              </div>

              <div className="flex gap-3">
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700">
                  Add to cart
                </button>
                <button
                  onClick={() =>
                    navigator.clipboard.writeText(window.location.href)
                  }
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-md text-sm hover:bg-slate-50"
                >
                  Buy Now
                </button>
              </div>
            </div>

            <hr className="my-6 border-slate-200" />

            {/* Description */}
            <div className="text-slate-700 leading-relaxed text-sm sm:text-base">
              <p>{product.description || "No description provided."}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;
