import React from "react";
import { Check } from "lucide-react";

export const COLOR_THEMES = [
  {
    id: "coral",
    name: "Coral Sunset",
    primary: "#ff407d",
    secondary: "#ff8a48",
    accent: "#ffb703",
    bgGradient: "linear-gradient(135deg, #ff407d 0%, #ff8a48 100%)",
  },
  {
    id: "ocean",
    name: "Ocean Blue",
    primary: "#3174f1",
    secondary: "#06b6d4",
    accent: "#38bdf8",
    bgGradient: "linear-gradient(135deg, #3174f1 0%, #06b6d4 100%)",
  },
  {
    id: "emerald",
    name: "Emerald Palm",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#34d399",
    bgGradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
  },
  {
    id: "golden",
    name: "Golden Hour",
    primary: "#f59e0b",
    secondary: "#ff6b35",
    accent: "#fbbf24",
    bgGradient: "linear-gradient(135deg, #f59e0b 0%, #ff6b35 100%)",
  },
  {
    id: "violet",
    name: "Cyber Violet",
    primary: "#a855f7",
    secondary: "#e879f9",
    accent: "#f43f5e",
    bgGradient: "linear-gradient(135deg, #a855f7 0%, #e879f9 100%)",
  },
  {
    id: "obsidian",
    name: "Obsidian",
    primary: "#38bdf8",
    secondary: "#818cf8",
    accent: "#f43f5e",
    bgGradient: "linear-gradient(135deg, #0f172a 0%, #38bdf8 100%)",
  },
];

export function ThemeSelector({ currentThemeId, onSelectTheme }) {
  return (
    <div className="theme-selector-wrapper">
      <label className="field-header">
        <span>Select Badge Color Theme</span>
      </label>

      <div className="color-swatches-grid">
        {COLOR_THEMES.map((theme) => {
          const isActive = theme.id === currentThemeId;
          return (
            <button
              key={theme.id}
              type="button"
              className={`swatch-pill ${isActive ? "active" : ""}`}
              onClick={() => onSelectTheme(theme.id)}
            >
              <span
                className="swatch-circle"
                style={{ background: theme.bgGradient }}
              >
                {isActive && <Check size={12} className="text-white" />}
              </span>
              <span className="swatch-label">{theme.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
