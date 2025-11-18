import React from "react";
import type { Product } from "../types";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

type Props = { product: Product };

export const ProductCard: React.FC<Props> = ({ product }) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="
        bg-white
        border border-slate-200
        rounded-2xl
        p-5
        shadow-sm
        hover:shadow-md
        transition-all
        duration-200
        overflow-hidden
      "
      aria-labelledby={`product-${product.id}-name`}
    >
      <div className="flex items-start gap-4">
        {/* Image placeholder / Logo circle */}
        <div
          className="flex-shrink-0 w-20 h-20 rounded-xl 
                        bg-slate-50 border border-slate-200
                        flex items-center justify-center"
        >
          <span className="text-slate-600 text-lg font-semibold select-none">
            {product.name.charAt(0).toUpperCase()}
          </span>
        </div>

        {/* DETAILS */}
        <div className="flex-1 min-w-0">
          {/* Name + Category */}
          <div>
            <h3
              id={`product-${product.id}-name`}
              className="text-lg font-semibold text-slate-900 leading-tight truncate"
            >
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-slate-500 truncate">
              {product.category}
            </p>
          </div>

          {/* Price & Stock */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-xl font-bold text-slate-900 leading-none">
                ₹{product.price.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-slate-500">per unit</p>
            </div>

            <span
              className={`
                inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
                ${
                  product.inStock
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }
              `}
              role="status"
            >
              {product.inStock ? "In stock" : "Out of stock"}
            </span>
          </div>

          {/* View Button */}
          <div className="mt-4">
            <Link
              to={`/products/${product.id}`}
              aria-label={`View ${product.name}`}
              className="
                inline-flex items-center gap-1
                text-sm font-medium text-indigo-600
                hover:text-indigo-700
              "
            >
              View Details
              <ChevronRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
