"use client";

import React, { useState, useEffect, useRef } from "react";
import { soundManager } from "@/lib/sound";
import { Camera, Image as ImageIcon, Copy, Check, Sliders, Download, Sparkles } from "lucide-react";

const DENSE_CHARS = " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";
const BLOCK_CHARS = " ░▒▓█";

export default function ImageToAscii() {
  const [asciiResult, setAsciiResult] = useState<string>("");
  const [width, setWidth] = useState<number>(60);
  const [contrast, setContrast] = useState<number>(1.15);
  const [colorMode, setColorMode] = useState<boolean>(true);
  const [charStyle, setCharStyle] = useState<"dense" | "blocks">("dense");
  const [inverted, setInverted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);
  const [renderKey, setRenderKey] = useState<number>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeImageRef = useRef<HTMLImageElement | null>(null);
  const outputCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const convertImageToAscii = (
    img: HTMLImageElement,
    targetWidth: number,
    targetContrast: number,
    isInverted: boolean,
    isColor: boolean,
    style: "dense" | "blocks"
  ) => {
    const offCanvas = document.createElement("canvas");
    const offCtx = offCanvas.getContext("2d");
    if (!offCtx) return;

    const aspectRatio = img.height / img.width;
    // Monospace character height/width ratio
    const charAspect = style === "blocks" ? 0.55 : 0.52;
    const targetHeight = Math.max(1, Math.floor(targetWidth * aspectRatio * charAspect));

    offCanvas.width = targetWidth;
    offCanvas.height = targetHeight;

    offCtx.drawImage(img, 0, 0, targetWidth, targetHeight);
    const imageData = offCtx.getImageData(0, 0, targetWidth, targetHeight);
    const data = imageData.data;

    const charSet = style === "blocks" ? BLOCK_CHARS : DENSE_CHARS;
    let textResult = "";

    // Prepare high-DPI output canvas for ultra-sharp True Color ASCII rendering
    const outCanvas = outputCanvasRef.current;
    const outCtx = outCanvas?.getContext("2d");
    const cellW = 7;
    const cellH = 12;

    if (outCanvas && outCtx && isColor) {
      outCanvas.width = targetWidth * cellW;
      outCanvas.height = targetHeight * cellH;
      outCtx.fillStyle = "#05070e";
      outCtx.fillRect(0, 0, outCanvas.width, outCanvas.height);
      outCtx.font = `bold ${cellH - 1}px "Courier New", Courier, monospace`;
      outCtx.textBaseline = "top";
    }

    for (let y = 0; y < targetHeight; y++) {
      for (let x = 0; x < targetWidth; x++) {
        const offset = (y * targetWidth + x) * 4;
        let r = data[offset];
        let g = data[offset + 1];
        let b = data[offset + 2];

        // Apply contrast to RGB for sharper colors
        const adjR = Math.max(0, Math.min(255, ((r / 255 - 0.5) * targetContrast + 0.5) * 255));
        const adjG = Math.max(0, Math.min(255, ((g / 255 - 0.5) * targetContrast + 0.5) * 255));
        const adjB = Math.max(0, Math.min(255, ((b / 255 - 0.5) * targetContrast + 0.5) * 255));

        let brightness = 0.299 * adjR + 0.587 * adjG + 0.114 * adjB;
        if (isInverted) {
          brightness = 255 - brightness;
        }

        const charIndex = Math.floor((brightness / 255) * (charSet.length - 1));
        const ch = charSet[charIndex];
        textResult += ch;

        if (outCanvas && outCtx && isColor) {
          // Boost minimum brightness slightly so dark hair/clothes still show ASCII texture
          const drawR = Math.min(255, Math.round(adjR * 1.08 + 10));
          const drawG = Math.min(255, Math.round(adjG * 1.08 + 10));
          const drawB = Math.min(255, Math.round(adjB * 1.08 + 10));
          outCtx.fillStyle = `rgb(${drawR}, ${drawG}, ${drawB})`;
          outCtx.fillText(ch === " " ? "." : ch, x * cellW, y * cellH);
        }
      }
      textResult += "\n";
    }

    setAsciiResult(textResult);
  };

  // Load default couple photo automatically on mount
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      activeImageRef.current = img;
      setImageLoaded(true);
      setRenderKey((k) => k + 1);
    };
    img.src = "/couple-photo.jpg";
  }, []);

  // Re-render whenever image loads or parameters change
  useEffect(() => {
    if (imageLoaded && activeImageRef.current) {
      convertImageToAscii(activeImageRef.current, width, contrast, inverted, colorMode, charStyle);
    }
  }, [imageLoaded, renderKey, width, contrast, inverted, colorMode, charStyle]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        activeImageRef.current = img;
        setImageLoaded(true);
        setRenderKey((k) => k + 1);
        soundManager.playLoveChime();
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleCopy = () => {
    if (!asciiResult) return;
    navigator.clipboard.writeText(asciiResult);
    setCopied(true);
    soundManager.playTone(600, 0.3);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPng = () => {
    if (!outputCanvasRef.current) return;
    const link = document.createElement("a");
    link.download = "umay-cindi-ascii-art.png";
    link.href = outputCanvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-7 backdrop-blur-sm relative shadow-2xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2">
            <Camera className="w-5 h-5 text-cyan-400" />
            CONVERT OUR PHOTO TO ASCII ART
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono mt-1">
            Lukisan ASCII detail tinggi (True-Color Pixel ASCII) dari foto Umay & Cindi!
          </p>
        </div>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs sm:text-sm font-mono flex items-center gap-2 shadow-lg shadow-cyan-500/20 transition-transform hover:scale-105 cursor-pointer"
        >
          <ImageIcon className="w-4 h-4" /> Ganti Foto Lain
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>

      {imageLoaded && (
        <div className="mt-4 p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-mono">
          <div className="flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-300">Detail: {width}px</span>
            <input
              type="range"
              min="60"
              max="180"
              step="10"
              value={width}
              onChange={(e) => setWidth(parseInt(e.target.value))}
              className="w-24 accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-300">Contrast: {contrast.toFixed(2)}</span>
            <input
              type="range"
              min="0.8"
              max="2.2"
              step="0.05"
              value={contrast}
              onChange={(e) => setContrast(parseFloat(e.target.value))}
              className="w-20 accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setColorMode(true)}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                colorMode ? "bg-rose-500 text-white font-bold" : "bg-slate-800 text-slate-400"
              }`}
            >
              🎨 Color Pixels
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCharStyle(charStyle === "dense" ? "blocks" : "dense")}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 cursor-pointer"
            >
              Style: {charStyle === "dense" ? "ASCII Detail (@#$)" : "Pixel Blocks (█▓▒)"}
            </button>
          </div>

          {!colorMode && (
            <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={inverted}
                onChange={(e) => setInverted(e.target.checked)}
                className="accent-cyan-400"
              />
              <span>Invert</span>
            </label>
          )}
        </div>
      )}

      {/* Output Display */}
      <div className="mt-5">
        {imageLoaded ? (
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs text-cyan-300 font-mono flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {colorMode
                  ? "True-Color Pixel ASCII Preview (Mirip Foto Asli):"
                  : "Monochrome Raw ASCII Text Preview:"}
              </span>
              <div className="flex items-center gap-2">
                {colorMode && (
                  <button
                    onClick={handleDownloadPng}
                    className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Simpan PNG</span>
                  </button>
                )}
                <button
                  onClick={handleCopy}
                  className="bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/40 px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied!" : "Salin Teks ASCII"}</span>
                </button>
              </div>
            </div>

            {/* Canvas output for True-Color Pixel ASCII */}
            <div className={colorMode ? "flex justify-center bg-[#05070e] border border-cyan-500/30 rounded-xl p-3 sm:p-5 overflow-x-auto shadow-inner" : "hidden"}>
              <canvas
                ref={outputCanvasRef}
                className="max-w-full h-auto rounded-lg shadow-2xl"
              />
            </div>

            {/* Raw Text ASCII preview when Mono mode selected */}
            {!colorMode && (
              <div className="bg-[#05070e] border border-cyan-500/30 rounded-xl p-3 sm:p-5 overflow-x-auto text-cyan-300 text-center font-mono text-[4px] sm:text-[6px] leading-[4.5px] sm:leading-[6.5px] select-all shadow-inner">
                <pre className="inline-block whitespace-pre">{asciiResult}</pre>
              </div>
            )}
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-700 hover:border-cyan-400 rounded-xl p-8 text-center cursor-pointer transition-colors bg-slate-950/40"
          >
            <Camera className="w-10 h-10 text-slate-500 mx-auto mb-2" />
            <p className="text-slate-300 font-mono text-sm">
              Klik di sini untuk upload foto kalian
            </p>
            <p className="text-slate-500 font-mono text-xs mt-1">
              File gambar (JPG, PNG) diproses secara instan di browsermu
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
