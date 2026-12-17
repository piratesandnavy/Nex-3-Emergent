import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "next-themes";
import ThemeToggle from "./ThemeToggle";

let container;
let root;

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  window.matchMedia = jest.fn().mockImplementation(() => ({ matches: false, addListener: jest.fn(), removeListener: jest.fn() }));
  window.localStorage.clear();
  document.documentElement.dataset.theme = "dark";
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  delete global.IS_REACT_ACT_ENVIRONMENT;
  delete window.matchMedia;
  document.documentElement.removeAttribute("data-theme");
});

test("keyboard-compatible switch starts in dark mode and saves light preference", () => {
  act(() => {
    root.render(
      <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} storageKey="nex3-theme">
        <ThemeToggle />
      </ThemeProvider>
    );
  });
  const toggle = container.querySelector('[role="switch"]');
  expect(toggle).not.toBeNull();
  expect(toggle.getAttribute("aria-checked")).toBe("false");
  act(() => toggle.dispatchEvent(new MouseEvent("click", { bubbles: true })));
  expect(toggle.getAttribute("aria-checked")).toBe("true");
  expect(window.localStorage.getItem("nex3-theme")).toBe("light");
  act(() => toggle.dispatchEvent(new MouseEvent("click", { bubbles: true })));
  expect(window.localStorage.getItem("nex3-theme")).toBe("dark");
});
