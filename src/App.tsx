import { Routes, Route, Link } from "react-router-dom";
import { ProductList } from "./features/products/ProductList";
import { ProductDetails } from "./features/products/ProductDetails";
import { getProducts } from "./api/product";
import { useEffect } from "react";
import React from "react";

export default function App() {
  const test = async () => {
    const res = await getProducts({ page: 1, limit: 8 });
    console.log("Response", res);
  };

  useEffect(() => {
    test();
  }, []);

  return (
    <div>
      <header>
        <nav>
          <Link
            to="/"
            aria-label="Home"
          >
            Listings Manager
          </Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route
            path="/"
            element={<ProductList />}
          />
          <Route
            path="/products/:id"
            element={<ProductDetails />}
          />
        </Routes>
      </main>
    </div>
  );
}
