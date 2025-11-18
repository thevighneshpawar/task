# 📦 Product Listings Manager  
*A responsive, accessible product-listing UI built with React, TypeScript, TailwindCSS, MSW mock API and Vite.*

This project demonstrates clean UI design, component architecture, search/filter/sort functionality, pagination, and frontend test coverage using Vitest & React Testing Library.

---

## 🚀 Features

### ✅ Product Listing
- Responsive grid (1 → 2 → 3 columns)
- Modern ecommerce-style UI  
- Smooth hover effects, shadows, rounded cards

### 🔍 Search
- Search by product name  
- Debounced input  
- Fully accessible `aria-label="Search products"` & `role="search"`

### 🔁 Sorting
Supports:
- Price: Low → High  
- Price: High → Low  
- Name: A → Z  
- Name: Z → A  

Sorting is handled at **MSW API level** for realism.

### 🏷️ Category Filters
- One-click selection  
- Highlight active category  
- Keyboard + screen-reader accessible

### 📄 Pagination
- Next / Previous buttons  
- Current page indicator  
- `aria-label` for screen readers (“Next page”, “Previous page”)

### ⚙️ Graceful States
- ⏳ Loading skeletons  
- 🔍 Empty state (“No products found”)  
- ❌ Error state when server fails  

### 🧪 Testing (Vitest + RTL)
Covers:
- Data loaded from MSW
- Pagination

---

## 🏗️ Tech Stack

| Area | Technology |
|------|------------|
| Frontend | React + TypeScript |
| Styling | TailwindCSS |
| Routing | React Router |
| Mock API | MSW (Mock Service Worker) |
| Bundler | Vite |
| Testing | Vitest + React Testing Library |
| Deployment | Vercel |

---



