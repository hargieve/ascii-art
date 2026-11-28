"use client";

import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { soundManager } from "@/lib/sound";
import { LOVE_LETTER_CONTENT } from "@/lib/ascii-art";
import { Mail, MailOpen, Heart, Copy, Check, Sparkles, X, Edit3 } from "lucide-react";

export default function LoveLetterModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [letterText, setLetterText] = useState(LOVE_LETTER_CONTENT);
  const [isEditing, setIsEditing] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [copied, setCopied] = useState(false);

  // Typewriter effect when opened
  useEffect(() => {
    if (!isOpen) {
      setDisplayedText("");
      return;
    }

    let i = 0;
    const fullText = letterText;
    setDisplayedText("");
    
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [isOpen, letterText]);

  const handleOpenLetter = () => {
    soundManager.playLoveChime();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#f43f5e", "#fb7185", "#fda4af", "#ffedd5"],
    });
    setIsOpen(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(letterText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const ASCII_ENVELOPE = `
       +---------------------------------------------+
       | \\                                         / |
       |   \\                 💌                  /   |
       |     \\                                 /     |
       |       +-----------------------------+       |
       |       |  SPECIAL DELIVERY FOR CINDI |       |
       |       |   FROM UMAY (1 MONTH MENSIV)|       |
       |       +-----------------------------+       |
       |     /                                 \\     |
       |   /                                     \\   |
       | /                                         \\ |
       +---------------------------------------------+
               [ >> CLICK ENVELOPE TO UNSEAL << ]
  `;

  return (
    <div className="w-full my-6">
      {/* Closed Envelope Teaser */}
      {!isOpen && (
        <div
          onClick={handleOpenLetter}
          className="group cursor-pointer bg-slate-900/90 border-2 border-rose-500/40 hover:border-rose-400 rounded-2xl p-6 sm:p-8 text-center transition-all duration-300 hover:shadow-[0_0_35px_rgba(244,63,94,0.35)] relative overflow-hidden"
        >
          <div className="flex items-center justify-center gap-2 mb-3 text-rose-400 font-mono text-sm tracking-wider font-semibold">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            <span>CONFIDENTIAL LOVE LETTER • UNOPENED</span>
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
          </div>

          <pre className="text-rose-300 text-[10px] sm:text-xs md:text-sm font-mono overflow-x-auto inline-block py-2 group-hover:scale-105 transition-transform duration-300">
            {ASCII_ENVELOPE}
          </pre>

          <div className="mt-4 flex items-center justify-center gap-2">
            <button className="bg-rose-500 hover:bg-rose-600 text-white font-mono text-xs sm:text-sm font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-rose-500/30 flex items-center gap-2 group-hover:animate-bounce">
              <Mail className="w-4 h-4" /> Buka Surat Dari Umay
            </button>
          </div>
        </div>
      )}

      {/* Opened Modal */}
      {isOpen && (
        <div className="bg-slate-950/95 border-2 border-rose-500/60 rounded-2xl p-5 sm:p-8 shadow-[0_0_50px_rgba(244,63,94,0.3)] backdrop-blur-xl relative">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
            <div className="flex items-center gap-2">
              <MailOpen className="w-5 h-5 text-rose-400" />
              <h4 className="text-base sm:text-lg font-bold text-white font-mono">
                Surat 1 Bulan: Umay untuk Cindi
              </h4>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-mono transition-colors"
                title="Edit / Personalize letter"
              >
                <Edit3 className="w-3.5 h-3.5 text-rose-400" />
                <span className="hidden sm:inline">{isEditing ? "Selesai Edit" : "Edit Pesan"}</span>
              </button>

              <button
                onClick={handleCopy}
                className="text-xs bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-mono transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copied ? "Tersalin!" : "Salin Surat"}</span>
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Letter Body */}
          {isEditing ? (
            <div className="space-y-3 font-mono">
              <p className="text-xs text-rose-300">
                ✏️ Edit surat ini sesuai kata hatimu, lalu klik "Selesai Edit":
              </p>
              <textarea
                value={letterText}
                onChange={(e) => setLetterText(e.target.value)}
                rows={12}
                className="w-full bg-slate-900 border border-rose-500/40 rounded-xl p-4 text-rose-100 text-sm font-mono focus:outline-none focus:border-rose-400 leading-relaxed"
              />
            </div>
          ) : (
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 sm:p-7 relative font-mono text-sm leading-relaxed text-slate-200 whitespace-pre-line overflow-y-auto max-h-[60vh] selection:bg-rose-500 selection:text-white">
              <div className="absolute top-3 right-3 text-rose-500/20 pointer-events-none text-6xl">
                ♥
              </div>
              {displayedText}
              {displayedText.length < letterText.length && (
                <span className="inline-block w-2 h-4 bg-rose-400 ml-1 animate-pulse" />
              )}
            </div>
          )}

          {/* Footer note */}
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-400 pt-3 border-t border-slate-800/80">
            <span className="flex items-center gap-1.5 text-rose-300">
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
              Tertulis dengan cinta dari hati Umay yang tulus.
            </span>
            <button
              onClick={() => {
                soundManager.playLoveChime();
                confetti({ particleCount: 50, spread: 60 });
              }}
              className="text-amber-300 hover:text-amber-200 flex items-center gap-1 underline underline-offset-4 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" /> Beri Ciuman Jauh (Love Burst)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
