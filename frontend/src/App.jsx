import { useEffect, useRef, useState } from "react";
import heic2any from "heic2any";
import { Header } from "./components/Header";
import { ImageUploader } from "./components/ImageUploader";
import { FormControls } from "./components/FormControls";
import { COLOR_THEMES } from "./components/ThemeSelector";
import { PreviewCanvas } from "./components/PreviewCanvas";
import { FeatureGrid } from "./components/FeatureGrid";
import confetti from "canvas-confetti";
import templateBgSrc from "./assets/template_bg.png";
import "./App.css";

function App() {
  const canvasRef = useRef(null);

  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [stack, setStack] = useState("");
  const [title, setTitle] = useState("");

  // Color Theme state for badge ID
  const [themeId, setThemeId] = useState("coral");

  // Full Site Theme state: "light" | "dark" | "blue"
  const [siteTheme, setSiteTheme] = useState("light");

  // Background Image object for canvas template
  const [templateImg, setTemplateImg] = useState(null);

  // Apply Site Theme attribute to root document
  useEffect(() => {
    document.documentElement.setAttribute("data-site-theme", siteTheme);
  }, [siteTheme]);

  // Preload Template Background Image
  useEffect(() => {
    const img = new Image();
    img.src = templateBgSrc;
    img.onload = () => {
      setTemplateImg(img);
    };
  }, []);

  // Default fallback user image initialization
  useEffect(() => {
    const placeholderCanvas = document.createElement("canvas");
    placeholderCanvas.width = 800;
    placeholderCanvas.height = 800;
    const pCtx = placeholderCanvas.getContext("2d");
    
    // Warm gradient
    const bgGrad = pCtx.createLinearGradient(0, 0, 800, 800);
    bgGrad.addColorStop(0, "#fff1f2");
    bgGrad.addColorStop(0.5, "#fda4af");
    bgGrad.addColorStop(1, "#f43f5e");
    pCtx.fillStyle = bgGrad;
    pCtx.fillRect(0, 0, 800, 800);

    // Glowing sun
    pCtx.fillStyle = "#ffffff";
    pCtx.beginPath();
    pCtx.arc(400, 420, 95, 0, Math.PI * 2);
    pCtx.fill();

    setImage(placeholderCanvas.toDataURL());
    setFileName("Picsart_26-07-20_22-10-31-717.jpg.jpg");
    setFileSize("0.7 MB");
  }, []);

  // Handle Photo Upload
  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessing(true);
      setFileName(file.name);
      const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
      setFileSize(`${sizeMB} MB`);

      const extension = file.name.split(".").pop().toLowerCase();
      const isHEIC =
        extension === "heic" ||
        extension === "heif" ||
        file.type === "image/heic" ||
        file.type === "image/heif";

      let imageFile = file;

      if (isHEIC) {
        const converted = await heic2any({
          blob: file,
          toType: "image/jpeg",
          quality: 0.9,
        });
        imageFile = Array.isArray(converted) ? converted[0] : converted;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target.result);
        setIsProcessing(false);
      };

      reader.readAsDataURL(imageFile);
    } catch (error) {
      console.error(error);
      setIsProcessing(false);
      alert("This photo could not be processed. Please try another JPG, PNG or HEIC image.");
    }
  };

  // Render HTML5 Canvas Graphic (1080x1080)
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 1080;
    canvas.height = 1080;

    const theme = COLOR_THEMES.find(t => t.id === themeId) || COLOR_THEMES[0];

    const renderGraphics = (userImgObj) => {
      // 1. Draw Template Beach Image as full background
      if (templateImg) {
        ctx.drawImage(templateImg, 0, 0, 1080, 1080);
      } else {
        const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1080);
        bgGrad.addColorStop(0, "#e0f2fe");
        bgGrad.addColorStop(0.5, "#bae6fd");
        bgGrad.addColorStop(1, "#7dd3fc");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 1080, 1080);
      }

      // 2. Sparkles / Diamonds on left margin
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
      ctx.shadowBlur = 4;
      ctx.fillStyle = theme.primary;
      ctx.font = "22px Arial";
      ctx.fillText("✦", 205, 230);
      ctx.fillText("✦", 200, 360);
      ctx.fillText("✦", 195, 490);
      ctx.restore();

      // 3. Canvas Title Header ("HH GOA 2026")
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
      ctx.shadowBlur = 8;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;

      ctx.textAlign = "left";

      // "HH"
      ctx.font = "900 80px Arial, sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText("HH", 225, 235);

      // "GOA 2026" in selected badge theme primary color
      ctx.fillStyle = theme.primary;
      ctx.fillText("GOA", 365, 235);
      ctx.fillText("2026", 575, 235);

      // Subheader "BUILD • LEARN • CONNECT"
      ctx.font = "700 20px Arial, sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText("BUILD • LEARN • CONNECT", 225, 275);
      ctx.restore();

      // 4. Photo Frame Box Dimensions
      const photoX = 225;
      const photoY = 300;
      const photoWidth = 630;
      const photoHeight = 440;

      if (userImgObj) {
        const imageRatio = userImgObj.width / userImgObj.height;
        const boxRatio = photoWidth / photoHeight;

        let sourceWidth = userImgObj.width;
        let sourceHeight = userImgObj.height;
        let sourceX = 0;
        let sourceY = 0;

        if (imageRatio > boxRatio) {
          sourceWidth = userImgObj.height * boxRatio;
          sourceX = (userImgObj.width - sourceWidth) / 2;
        } else {
          sourceHeight = userImgObj.width / boxRatio;
          sourceY = (userImgObj.height - sourceHeight) / 2;
        }

        ctx.save();
        ctx.beginPath();
        ctx.roundRect(photoX, photoY, photoWidth, photoHeight, 40);
        ctx.clip();
        ctx.drawImage(
          userImgObj,
          sourceX,
          sourceY,
          sourceWidth,
          sourceHeight,
          photoX,
          photoY,
          photoWidth,
          photoHeight
        );
        ctx.restore();
      }

      // Photo Frame Primary Theme Color Outline Stroke
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
      ctx.shadowBlur = 12;
      ctx.strokeStyle = theme.primary;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.roundRect(photoX - 3, photoY - 3, photoWidth + 6, photoHeight + 6, 44);
      ctx.stroke();
      ctx.restore();

      // 5. Bottom Floating Glassmorphism Metadata Card
      const cardX = 215;
      const cardY = 650;
      const cardW = 650;
      const cardH = 340;

      ctx.save();
      // Drop Shadow for Floating Effect
      ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
      ctx.shadowBlur = 35;
      ctx.shadowOffsetY = 12;

      // Glass Fill Gradient (Frosted Glass Translucency)
      const glassGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
      if (siteTheme === "dark" || themeId === "obsidian") {
        glassGrad.addColorStop(0, "rgba(18, 20, 32, 0.88)");
        glassGrad.addColorStop(1, "rgba(10, 12, 20, 0.75)");
      } else {
        glassGrad.addColorStop(0, "rgba(255, 255, 255, 0.72)");
        glassGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.58)");
        glassGrad.addColorStop(1, "rgba(255, 255, 255, 0.45)");
      }
      ctx.fillStyle = glassGrad;

      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 36);
      ctx.fill();

      // Specular Glass Border Stroke Highlight
      ctx.shadowColor = "transparent";
      const borderGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
      borderGrad.addColorStop(0, "rgba(255, 255, 255, 0.9)");
      borderGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.4)");
      borderGrad.addColorStop(1, "rgba(255, 255, 255, 0.7)");
      ctx.strokeStyle = borderGrad;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // A. Name Text in High-Contrast Theme Gradient
      ctx.textAlign = "left";
      ctx.font = "900 48px Arial, sans-serif";
      
      const nameGrad = ctx.createLinearGradient(cardX + 45, 0, cardX + 350, 0);
      if (themeId === "obsidian") {
        nameGrad.addColorStop(0, "#38bdf8");
        nameGrad.addColorStop(1, "#818cf8");
      } else {
        nameGrad.addColorStop(0, theme.primary);
        nameGrad.addColorStop(1, theme.secondary);
      }
      ctx.fillStyle = nameGrad;
      ctx.fillText(name || "Your Name", cardX + 45, cardY + 75);

      // B. Role Item (Primary Theme Circle Badge)
      ctx.fillStyle = theme.primary;
      ctx.beginPath();
      ctx.arc(cardX + 60, cardY + 145, 18, 0, Math.PI * 2);
      ctx.fill();

      // User Silhouette Inside Badge
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(cardX + 60, cardY + 140, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cardX + 60, cardY + 155, 11, Math.PI, 0);
      ctx.fill();

      ctx.font = "700 24px Arial, sans-serif";
      ctx.fillStyle = (siteTheme === "dark" || themeId === "obsidian") ? "#f8fafc" : "#0f172a";
      ctx.fillText(role || "Developer", cardX + 95, cardY + 153);

      // C. Stack Item (Secondary Theme Circle Badge)
      ctx.fillStyle = theme.secondary;
      ctx.beginPath();
      ctx.arc(cardX + 60, cardY + 205, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 14px Arial";
      ctx.textAlign = "center";
      ctx.fillText("</>", cardX + 60, cardY + 210);

      ctx.textAlign = "left";
      ctx.font = "700 22px Arial, sans-serif";
      ctx.fillStyle = (siteTheme === "dark" || themeId === "obsidian") ? "#f8fafc" : "#0f172a";
      ctx.fillText(stack ? `STACK • ${stack}` : "STACK • React • Python • AI", cardX + 95, cardY + 213);

      // D. Builder Title (Accent Circle Badge)
      ctx.fillStyle = theme.accent;
      ctx.beginPath();
      ctx.arc(cardX + 60, cardY + 265, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "18px Arial";
      ctx.textAlign = "center";
      ctx.fillText("★", cardX + 60, cardY + 271);

      ctx.textAlign = "left";
      ctx.font = "700 22px Arial, sans-serif";
      ctx.fillStyle = (siteTheme === "dark" || themeId === "obsidian") ? "#f8fafc" : "#0f172a";
      ctx.fillText(title || "AI Builder", cardX + 95, cardY + 273);

      // E. Script Hashtag `#FrameInGoa` in Theme Primary Color
      ctx.textAlign = "right";
      ctx.font = "bold italic 36px 'Brush Script MT', cursive, sans-serif";
      ctx.fillStyle = theme.primary;
      ctx.fillText("#FrameInGoa", cardX + cardW - 40, cardY + cardH - 55);

      // Cyan wave line under hashtag
      ctx.strokeStyle = "#06b6d4";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cardX + cardW - 240, cardY + cardH - 35);
      ctx.bezierCurveTo(cardX + cardW - 190, cardY + cardH - 50, cardX + cardW - 140, cardY + cardH - 20, cardX + cardW - 90, cardY + cardH - 35);
      ctx.stroke();
    };

    if (image) {
      const imgObj = new Image();
      imgObj.onload = () => renderGraphics(imgObj);
      imgObj.src = image;
    } else {
      renderGraphics(null);
    }
  }, [image, name, role, stack, title, themeId, siteTheme, templateImg]);

  // Download Graphic PNG
  const downloadGraphic = () => {
    if (!canvasRef.current) return;
    const theme = COLOR_THEMES.find(t => t.id === themeId) || COLOR_THEMES[0];
    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: [theme.primary, theme.secondary, theme.accent, "#38bdf8"]
      });
    } catch (e) {
      console.log(e);
    }
    const canvas = canvasRef.current;
    const link = document.createElement("a");
    link.download = `HH-Goa-2026-${(name || "Builder").replace(/\s+/g, "_")}-${theme.id}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // Share to X
  const shareToX = () => {
    const text = encodeURIComponent(
      `I created my official HH Goa 2026 graphic badge! 🚀 #FrameInGoa`
    );
    const xUrl = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(xUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="app">
      <Header
        currentSiteTheme={siteTheme}
        onSelectSiteTheme={setSiteTheme}
      />

      <main className="container">
        {/* Left Column: CREATE YOUR GRAPHIC */}
        <section className="panel-left">
          <div className="panel-title-row">
            <span className="sparkle-icon">✦</span>
            <h2 className="panel-title-text">CREATE YOUR GRAPHIC</h2>
          </div>
          <p className="panel-subtitle-text">
            Upload your photo and personalize your HH Goa 2026 frame.
          </p>

          <ImageUploader
            onImageSelect={handleImageUpload}
            fileName={fileName}
            fileSize={fileSize}
            isProcessing={isProcessing}
            imagePreview={image}
          />

          <FormControls
            name={name}
            setName={setName}
            role={role}
            setRole={setRole}
            stack={stack}
            setStack={setStack}
            title={title}
            setTitle={setTitle}
            themeId={themeId}
            setThemeId={setThemeId}
            onDownload={downloadGraphic}
            onShare={shareToX}
            hasImage={!!image}
          />
        </section>

        {/* Right Column: LIVE PREVIEW */}
        <PreviewCanvas
          canvasRef={canvasRef}
          hasImage={!!image}
          onDownload={downloadGraphic}
        />
      </main>

      <FeatureGrid />
    </div>
  );
}

export default App;