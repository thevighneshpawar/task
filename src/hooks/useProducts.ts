import { useEffect, useState } from "react";
import type { Product, ListResponse } from "../types";
import type { GetProductsParams } from "../api/product";
import { getProducts } from "../api/product";

export const useProducts = (params: GetProductsParams) => {
  const [data, setData] = useState<ListResponse<Product> | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);

    getProducts(params, ctrl.signal)
      .then((res) => setData(res))
      .catch((err) => {
        if ((err as DOMException)?.name === "AbortError") return;
        setError(err);
      })
      .finally(() => setLoading(false));

    return () => ctrl.abort();
    // JSON.stringify is used; params is expected small & stable
  }, [JSON.stringify(params)]);

  return { data, loading, error } as const;
};
