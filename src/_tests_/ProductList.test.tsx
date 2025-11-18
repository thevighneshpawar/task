// src/_tests_/ProductList.test.tsx
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { screen } from "@testing-library/dom";
import { ProductList } from "../features/products/ProductList";
import { MemoryRouter } from "react-router-dom";

/** render wrapper that includes router */
const renderProductList = () =>
  render(
    <MemoryRouter>
      <ProductList />
    </MemoryRouter>
  );

describe("ProductList", () => {
  it("loads and shows products from MSW", async () => {
    renderProductList();

    // wait for a known product name to appear (async). findBy* waits until present.
    const items = await screen.findAllByText(/Noise-Canceling Headphones/i);
    expect(items.length).toBeGreaterThan(0);

    // there should be some "Showing" or count text (non-strict)
    expect(screen.getByText(/Showing|results/i)).toBeInTheDocument();
  });

  it("paginates to the next page", async () => {
    renderProductList();

    // wait for initial load
    await screen.findAllByText(/Noise-Canceling Headphones/i);

    // There may be multiple Next buttons in DOM (page nav duplicated). Pick the first one.
    const nextButtons = screen.getAllByRole("button", {
      name: /next page|next/i,
    });
    const next = nextButtons[0];
    await userEvent.click(next);

    // wait for an item that lives on page 2 (choose any from your mock)
    await screen.findByText(/Yoga Mat|Smartwatch|Backpack/i);
  });
});
