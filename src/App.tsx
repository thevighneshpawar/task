import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import { ProductList } from "./features/products/ProductList";
import { FloatingNavbar } from "./components/FloatingNavbar";
import { ProductDetails } from "./features/products/ProductDetails";

const App: React.FC = () => {
  return (
    <div
      className="min-h-screen bg-gradient-to-b from-slate-50 to-white
 text-gray-900"
    >
      <FloatingNavbar />

      <main className="max-w-6xl mx-auto px-4 py-8 mt-10">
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
};

export default App;
