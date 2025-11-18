import type { Product, ListResponse } from "../types";

const buildQuery = (params: Record<string, unknown>) => {
  const s = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || String(v) === "") return;
    s.set(k, String(v));
  });
  const qs = s.toString();
  return qs ? `?${qs}` : "";
};

export type GetProductsParams = {
  page?: number;
  limit?: number;
  q?: string;
  category?: string;
  sort?: "price_asc" | "price_desc" | "name_asc" | "name_desc" | string;
};

export const getProducts = async (
  params: GetProductsParams = {},
  signal?: AbortSignal
): Promise<ListResponse<Product>> => {
  const q = buildQuery(params as Record<string, unknown>);
  const res = await fetch(`/products${q}`, {
    method: "GET",
    signal,
    credentials: "same-origin",
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`getProducts failed: ${res.status} ${txt}`);
  }

  return (await res.json()) as ListResponse<Product>;
};

export const getProduct = async (
  id: string,
  signal?: AbortSignal
): Promise<Product> => {
  const res = await fetch(`/products/${encodeURIComponent(id)}`, {
    method: "GET",
    signal,
    credentials: "same-origin",
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`getProduct failed: ${res.status} ${txt}`);
  }

  return (await res.json()) as Product;
};
