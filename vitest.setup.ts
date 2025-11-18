// vitest.setup.ts
import { afterAll, afterEach, beforeAll, expect } from "vitest";
import * as matchers from "@testing-library/jest-dom/matchers";
import { server } from "./src/mocks/server";

// Extend expect BEFORE MSW starts
expect.extend(matchers);

// Start MSW for tests
beforeAll(() => server.listen({ onUnhandledRequest: "warn" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
