"use client";

import React, { useState } from "react";
import { soundManager } from "@/lib/sound";
import confetti from "canvas-confetti";
import {
  ASCII_BIG_HEART,
  ASCII_LDR_SCENE,
  ASCII_CATS_COUPLE,
  ASCII_LOVE_CALENDAR,
  ASCII_ROSE,
} from "@/lib/ascii-art";
import { Heart, Moon, Cat, Calendar, Flower2, Copy, Check, Eye } from "lucide-react";

export default function AsciiGallery() {
  const [activeTab, setActiveTab] = useState(0);
  const [colorTheme, setColorTheme] = useState<"pink" | "green" | "cyan" | "gold">("pink");
  const [copied, setCopied] = useState(false);

  const scenes = [
    {
      id: "big-heart",
      title: "18 Days Big Heart",
      icon: Heart,
      art: ASCII_BIG_HEART,
      desc: "Simbol cinta 3D ASCII Umay & Cindi menyambut 18 hari bersama (Road to 1 Month).",
    },
    {
      id: "ldr-scene",
      title: "LDR Across The Sky",
      icon: Moon,
      art: ASCII_LDR_SCENE,
      desc: "Dua hati yang terhubung lewat satu bulan dan sinyal rindu yang sama.",
    },
    {
      id: "cats-couple",
      title: "Sleepy Cats Hug",
      icon: Cat,
      art: ASCII_CATS_COUPLE,
      desc: "Umay & Cindi versi kucing manis yang selalu nempel walau di layar.",
    },
    {
      id: "calendar",
      title: "Love Log (Day 18)",
      icon: Calendar,
      art: ASCII_LOVE_CALENDAR,
      desc: "Kalender kenangan 18 hari penuh chat, video call, dan deep talk.",
    },
    {
      id: "rose",
      title: "The Eternal Rose",
      icon: Flower2,
      art: ASCII_ROSE,
      desc: "Mawar abadi dalam barisan ASCII yang gak akan pernah layu.",
    },
  ];

  const currentScene = scenes[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentScene.art);
    setCopied(true);
    soundManager.playTone(600, 0.4);
    setTimeout(() => setCopied(false), 2000);
  };

  const getThemeClass = () => {
    switch (colorTheme) {
      case "green":
        return "text-emerald-400 text-glow-cyan bg-slate-950/90 border-emerald-500/30";
      case "cyan":
        return "text-cyan-400 text-glow-cyan bg-slate-950/90 border-cyan-500/30";
      case "gold":
        return "text-amber-300 text-glow-amber bg-slate-950/90 border-amber-500/30";
      case "pink":
      default:
        return "text-rose-400 text-glow-pink bg-slate-950/90 border-rose-500/30";
    }
  };

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-7 backdrop-blur-sm relative shadow-2xl">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2">
            <Eye className="w-5 h-5 text-rose-500" />
            ASCII ART GALLERY & CINEMATIC SCENES
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono mt-1">
            Karya seni karakter ASCII spesial perayaan 1 bulan Umay & Cindi
          </p>
        </div>

        {/* Color Switcher */}
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-slate-400">Palette:</span>
          <button
            onClick={() => setColorTheme("pink")}
            className={`w-6 h-6 rounded-full bg-rose-500 transition-all ${colorTheme === "pink" ? "ring-2 ring-white scale-110 shadow-lg shadow-rose-500/50" : "opacity-60"
              }`}
            title="Cyber Pink"
          />
          <button
            onClick={() => setColorTheme("cyan")}
            className={`w-6 h-6 rounded-full bg-cyan-400 transition-all ${colorTheme === "cyan" ? "ring-2 ring-white scale-110 shadow-lg shadow-cyan-400/50" : "opacity-60"
              }`}
            title="Neon Cyan"
          />
          <button
            onClick={() => setColorTheme("green")}
            className={`w-6 h-6 rounded-full bg-emerald-400 transition-all ${colorTheme === "green" ? "ring-2 ring-white scale-110 shadow-lg shadow-emerald-400/50" : "opacity-60"
              }`}
            title="Retro Matrix Green"
          />
          <button
            onClick={() => setColorTheme("gold")}
            className={`w-6 h-6 rounded-full bg-amber-400 transition-all ${colorTheme === "gold" ? "ring-2 ring-white scale-110 shadow-lg shadow-amber-400/50" : "opacity-60"
              }`}
            title="Warm Amber"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar border-b border-slate-800/80">
        {scenes.map((scene, idx) => {
          const Icon = scene.icon;
          const isActive = activeTab === idx;
          return (
            <button
              key={scene.id}
              onClick={() => {
                setActiveTab(idx);
                soundManager.playTone(400 + idx * 80, 0.3);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all duration-200 ${isActive
                ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30 scale-105"
                : "bg-slate-950/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800"
                }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{scene.title}</span>
            </button>
          );
        })}
      </div>

      {/* Art Display Viewport */}
      <div className="mt-5 relative">
        <div className="flex items-center justify-between mb-3 px-1">
          <p className="text-xs text-slate-400 font-mono italic">
            "{currentScene.desc}"
          </p>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-mono transition-all hover:border-rose-400"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied ASCII!" : "Copy Raw ASCII"}</span>
          </button>
        </div>

        <div
          className={`border rounded-xl p-4 sm:p-6 overflow-x-auto transition-colors duration-300 relative group ${getThemeClass()}`}
        >
          {/* Subtle Scanline Overlay */}
          <div className="absolute inset-0 pointer-events-none scanline opacity-30" />

          <pre className="font-mono text-[10px] sm:text-xs md:text-sm leading-snug whitespace-pre tracking-normal select-all">
            {currentScene.art}
          </pre>
        </div>
      </div>
    </div>
  );
}
