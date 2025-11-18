// src/__tests__/test-utils.tsx
import React from "react";
import { render as rtlRender } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

export const renderWithRouter = (
  ui: React.ReactElement,
  { route = "/" } = {}
) => {
  window.history.pushState({}, "Test page", route);
  return rtlRender(<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>);
};
