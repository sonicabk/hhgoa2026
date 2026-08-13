import React, { useRef } from "react";
import { UploadCloud, Image as ImageIcon, CheckCircle, Loader2 } from "lucide-react";

export function ImageUploader({ onImageSelect, fileName, isProcessing, imagePreview, fileSize }) {
  const fileInputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageSelect({ target: { files: [e.dataTransfer.files[0]] } });
    }
  };

  return (
    <div className="upload-section">
      <div
        className={`upload-drop-area ${isProcessing ? "processing" : ""}`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => !isProcessing && fileInputRef.current?.click()}
      >
        <div className="cloud-icon-circle">
          {isProcessing ? (
            <Loader2 className="animate-spin text-orange-500" size={28} />
          ) : (
            <UploadCloud size={28} className="cloud-svg" />
          )}
        </div>

        <h4 className="upload-area-title">
          {isProcessing ? "Processing photo..." : "Upload Your Photo"}
        </h4>
        <span className="upload-area-formats">JPG / PNG / HEIC</span>
        <span className="upload-area-link">Click to browse</span>
      </div>

      {imagePreview && (
        <div className="file-info-bar">
          <div className="file-info-left">
            <div className="file-icon-square green-square">
              <ImageIcon size={20} className="text-emerald-600" />
            </div>
            <div className="file-details">
              <strong className="file-name">{fileName || "photo.jpg"}</strong>
              <span className="file-size">{fileSize || "2.4 MB"}</span>
            </div>
          </div>
          <div className="file-check-circle">
            <CheckCircle size={20} className="check-svg" />
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.heic,.heif,image/jpeg,image/png,image/heic,image/heif"
        onChange={onImageSelect}
        hidden
      />
    </div>
  );
}
