import React from "react";
import { UploadCloud, Crop, Palette, Zap, Smartphone, Heart } from "lucide-react";

export function FeatureGrid() {
  const features = [
    {
      bgClass: "card-orange-tint",
      icon: <UploadCloud size={26} className="feature-svg svg-orange" />,
      title: "Easy Upload",
      titleClass: "title-orange",
      desc: "Supports JPG, PNG, HEIC formats"
    },
    {
      bgClass: "card-green-tint",
      icon: <Crop size={26} className="feature-svg svg-green" />,
      title: "Smart Cropping",
      titleClass: "title-green",
      desc: "Automatic positioning for perfect fit"
    },
    {
      bgClass: "card-yellow-tint",
      icon: <Palette size={26} className="feature-svg svg-yellow" />,
      title: "Attractive Design",
      titleClass: "title-yellow",
      desc: "Vibrant HH Goa 2026 branded frame"
    },
    {
      bgClass: "card-green-tint",
      icon: <Zap size={26} className="feature-svg svg-green" />,
      title: "Fast Generation",
      titleClass: "title-green",
      desc: "Instant preview with no loading time"
    },
    {
      bgClass: "card-orange-tint",
      icon: <Smartphone size={26} className="feature-svg svg-orange" />,
      title: "Mobile Friendly",
      titleClass: "title-orange",
      desc: "Fully responsive on all devices"
    }
  ];

  return (
    <div className="bottom-section">
      <div className="features-row">
        {features.map((item, idx) => (
          <div key={idx} className={`feature-pill-card ${item.bgClass}`}>
            <div className="icon-wrapper">{item.icon}</div>
            <div className="text-wrapper">
              <h4 className={`feature-card-title ${item.titleClass}`}>{item.title}</h4>
              <p className="feature-card-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <footer className="page-footer">
        <div className="footer-passion">
          <Heart size={14} className="heart-icon" />
          <span>Made with passion for builders</span>
        </div>
        <div className="footer-links">
          <span className="footer-brand">HH Goa 2026</span>
          <span className="footer-dot">•</span>
          <span className="footer-hashtag">#FrameInGoa</span>
        </div>
      </footer>
    </div>
  );
}
