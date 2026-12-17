import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/** Two-state, keyboard-operable switch that follows the global Nex3 theme. */
export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const light = theme === "light";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={light}
      aria-label="Light mode"
      title={light ? "Switch to dark mode" : "Switch to light mode"}
      data-testid="nex3-theme-toggle"
      className="nex3-theme-toggle"
      onClick={() => setTheme(light ? "dark" : "light")}
    >
      <span className="nex3-theme-thumb" aria-hidden="true" />
      <span className="nex3-theme-icon" aria-hidden="true"><Moon size={16} strokeWidth={1.8} /></span>
      <span className="nex3-theme-icon" aria-hidden="true"><Sun size={17} strokeWidth={1.8} /></span>
    </button>
  );
}
