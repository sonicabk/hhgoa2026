import React from "react";
import { Sun, Moon, Cloud, Check } from "lucide-react";

export function Header({ currentSiteTheme, onSelectSiteTheme }) {
  const themes = [
    { id: "light", name: "Light Mode", icon: <Sun size={14} className="text-amber-500" /> },
    { id: "dark", name: "Dark Mode", icon: <Moon size={14} className="text-sky-400" /> },
    { id: "blue", name: "Sky Blue", icon: <Cloud size={14} className="text-sky-500" /> }
  ];

  return (
    <header className="app-header">
      <div className="header-container">
        <div className="header-brand">
          {/* Wave Ribbon Emblem Logo */}
          <div className="logo-emblem">
            <svg viewBox="0 0 70 55" width="54" height="44" fill="none">
              <circle cx="26" cy="16" r="9.5" fill="#f59e0b" />
              <path
                d="M 14 25 C 22 15, 34 18, 44 24 C 50 28, 56 22, 60 18"
                stroke="#06b6d4"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 12 35 C 24 22, 38 38, 50 34 C 56 32, 60 28, 62 26"
                stroke="#ea580c"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 45 36 L 45 16"
                stroke="#d97706"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <ellipse
                cx="45"
                cy="11"
                rx="9"
                ry="5"
                fill="#16a34a"
                transform="rotate(-20 45 11)"
              />
            </svg>
          </div>

          <div className="brand-text-group">
            <h1 className="brand-title">
              HH <span className="title-pink">GOA 2026</span>
            </h1>
            <p className="brand-tagline">
              Create. Personalize. Share. <span className="tag-pink">#FrameInGoa</span>
            </p>
          </div>
        </div>

        {/* Site Theme Switcher Controls */}
        <div className="header-right-controls">
          <div className="site-theme-switcher">
            <span className="switcher-label">Mode:</span>
            <div className="switcher-buttons">
              {themes.map((t) => {
                const isActive = t.id === currentSiteTheme || (t.id === "blue" && currentSiteTheme === "green");
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`theme-toggle-btn ${t.id} ${isActive ? "active" : ""}`}
                    onClick={() => onSelectSiteTheme(t.id)}
                    title={`Switch to ${t.name}`}
                  >
                    {t.icon}
                    <span>{t.name}</span>
                    {isActive && <Check size={12} className="check-icon" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="header-badge-pink">
            <Sun size={15} className="sun-icon animate-spin-slow" />
            <span>#FrameInGoa</span>
          </div>
        </div>
      </div>
    </header>
  );
}
