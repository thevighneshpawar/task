import type { ListResponse, Product } from "../types";
import { apiRequest } from "./client";

export type GetProductsParams = {
  page?: number;
  limit?: number;
};

function buildQuery(params: Record<string, any>) {
  const q = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      q.set(key, String(value));
    }
  });
  return q.toString() ? `?${q.toString()}` : "";
}

export async function getProducts(
  params: GetProductsParams = {}
): Promise<ListResponse<Product>> {
  const query = buildQuery(params);
  return apiRequest<ListResponse<Product>>(`/products${query}`);
}
