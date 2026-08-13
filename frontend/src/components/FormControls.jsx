import React from "react";
import { User, Briefcase, Code2, Star, Download, Info } from "lucide-react";
import { ThemeSelector, COLOR_THEMES } from "./ThemeSelector";

export function FormControls({
  name,
  setName,
  role,
  setRole,
  stack,
  setStack,
  title,
  setTitle,
  themeId,
  setThemeId,
  onDownload,
  onShare,
  hasImage
}) {
  const selectedTheme = COLOR_THEMES.find(t => t.id === themeId) || COLOR_THEMES[0];

  return (
    <div className="form-controls-wrapper">
      {/* Color Selector */}
      <ThemeSelector
        currentThemeId={themeId}
        onSelectTheme={setThemeId}
      />

      <div className="inputs-group">
        {/* Name */}
        <div className="field-container">
          <label className="field-header">
            <User size={15} style={{ color: selectedTheme.primary }} />
            <span>Name</span>
          </label>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Role */}
        <div className="field-container">
          <label className="field-header">
            <Briefcase size={15} style={{ color: selectedTheme.primary }} />
            <span>Role</span>
          </label>
          <input
            type="text"
            placeholder="Developer"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
        </div>

        {/* Stack */}
        <div className="field-container">
          <label className="field-header">
            <Code2 size={15} style={{ color: selectedTheme.secondary }} />
            <span>Stack (Technologies)</span>
          </label>
          <input
            type="text"
            placeholder="React • Python • AI"
            value={stack}
            onChange={(e) => setStack(e.target.value)}
          />
        </div>

        {/* Builder Title */}
        <div className="field-container">
          <label className="field-header">
            <Star size={15} style={{ color: selectedTheme.accent }} />
            <span>Builder Title</span>
          </label>
          <input
            type="text"
            placeholder="AI Builder"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
      </div>

      {/* Dynamic Colored Action Buttons */}
      <div className="actions-group">
        <button
          type="button"
          className="btn-download-dynamic"
          style={{
            background: selectedTheme.bgGradient || selectedTheme.primary,
            color: "#ffffff",
          }}
          onClick={onDownload}
        >
          <Download size={18} />
          <span>DOWNLOAD PNG ({selectedTheme.name.toUpperCase()})</span>
        </button>

        <button
          type="button"
          className="btn-share-dynamic"
          style={{
            color: selectedTheme.primary,
            borderColor: selectedTheme.primary,
          }}
          onClick={onShare}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
          <span>SHARE TO X</span>
        </button>

        <div className="download-info-note">
          <Info size={14} className="info-icon" />
          <span>Your graphic will be generated in {selectedTheme.name} theme.</span>
        </div>
      </div>
    </div>
  );
}
