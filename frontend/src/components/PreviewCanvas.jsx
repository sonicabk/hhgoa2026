import React from "react";

export function PreviewCanvas({ canvasRef, hasImage, onDownload }) {
  return (
    <section className="preview-card">
      <div className="preview-card-header">
        <div className="preview-title-block">
          <div className="title-row">
            <span className="coral-dot-title"></span>
            <h3 className="preview-title-coral">LIVE PREVIEW</h3>
          </div>
          <p className="preview-subtitle">Your graphic updates automatically</p>
        </div>

        <div className="live-pill-badge">
          <span className="live-dot-green"></span>
          <span>LIVE</span>
        </div>
      </div>

      <div className="canvas-container">
        <canvas ref={canvasRef} className="graphic-canvas" />
      </div>
    </section>
  );
}
