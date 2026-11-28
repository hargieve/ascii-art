"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { soundManager } from "@/lib/sound";
import { ASCII_HERO_TITLE, ASCII_1_MONTH_BANNER } from "@/lib/ascii-art";
import StarryBackground from "@/components/StarryBackground";
import AudioPlayer from "@/components/AudioPlayer";
import DayCounter from "@/components/DayCounter";
import DistanceCalculator from "@/components/DistanceCalculator";
import LoveLetterModal from "@/components/LoveLetterModal";
import AsciiGallery from "@/components/AsciiGallery";
import ImageToAscii from "@/components/ImageToAscii";
import SpotifyCard from "@/components/SpotifyCard";
import LdrPhotoGallery from "@/components/LdrPhotoGallery";
import PasswordGate from "@/components/PasswordGate";
import { Heart, Sparkles, Plane, Terminal } from "lucide-react";

export default function Home() {
  const [hugCount, setHugCount] = useState(1);

  const handleVirtualHug = () => {
    soundManager.playLoveChime();
    setHugCount((prev) => prev + 1);

    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.7 },
      colors: ["#f43f5e", "#fda4af", "#fb7185", "#38bdf8"],
    });
  };

  return (
    <PasswordGate>
      <div className="relative min-h-screen text-slate-100 flex flex-col items-center overflow-x-hidden pb-24 selection:bg-rose-500 selection:text-white">
        {/* Animated Monospace Stars Background */}
        <StarryBackground />

        {/* Floating Audio Player */}
        <AudioPlayer />

        {/* Retro Navigation Header */}
        <header className="w-full max-w-5xl px-4 pr-20 sm:pr-4 py-4 sm:py-6 flex items-center justify-between gap-2 border-b border-slate-800/80 z-10 backdrop-blur-sm">
          <div className="flex items-center gap-2 min-w-0">
            <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 animate-pulse shrink-0" />
            <span className="font-mono text-[11px] sm:text-sm font-bold tracking-wider text-white truncate">
              UMAY & CINDI <span className="text-rose-400">♥</span> ARCHIVE
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] sm:text-xs font-mono bg-rose-950/80 text-rose-300 border border-rose-500/30 px-2.5 sm:px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
              <Plane className="w-3 h-3 text-cyan-400 shrink-0" />
              <span className="hidden sm:inline">LDR CONNECTION: STABLE</span>
              <span className="sm:hidden">LDR: STABLE</span>
            </span>
          </div>
        </header>

        {/* Main Content Container */}
        <main className="w-full max-w-5xl px-4 sm:px-6 mt-6 sm:mt-10 flex flex-col gap-7 sm:gap-10 z-10">
          
          {/* HERO SECTION */}
          <section className="text-center flex flex-col items-center w-full">
            {/* ASCII Banner */}
            <div className="w-full overflow-x-auto text-center py-1.5 no-scrollbar">
              <pre className="text-rose-500 font-mono text-[clamp(7.5px,2.3vw,14px)] leading-tight inline-block font-extrabold select-none text-glow-pink">
                {ASCII_HERO_TITLE}
              </pre>
            </div>

            <div className="w-full overflow-x-auto text-center py-1 no-scrollbar mt-0.5">
              <pre className="text-cyan-400 font-mono text-[clamp(5.2px,1.72vw,12px)] leading-tight inline-block font-bold select-none text-glow-cyan">
                {ASCII_1_MONTH_BANNER}
              </pre>
            </div>

            {/* Interactive Virtual Hug Button */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleVirtualHug}
                className="bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-mono text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-[0_0_25px_rgba(244,63,94,0.4)] flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white animate-bounce" />
                <span>Kirim Peluk Virtual ({hugCount})</span>
              </button>

              <button
                onClick={() => {
                  soundManager.playTone(523.25, 0.5);
                  const el = document.getElementById("letter-section");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-slate-900 hover:bg-slate-800 text-rose-300 border border-rose-500/40 font-mono text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl transition-all cursor-pointer"
              >
                💌 Buka Surat Cinta
              </button>
            </div>
          </section>

          {/* 1. DAY COUNTER & METRICS */}
          <section>
            <DayCounter />
          </section>

          {/* 2. LDR TELEMETRY & DISTANCE LINK */}
          <section>
            <DistanceCalculator />
          </section>

          {/* 3. SECRET LOVE LETTER MODAL / ENVELOPE */}
          <section id="letter-section">
            <LoveLetterModal />
          </section>

          {/* 4. ASCII ART GALLERY & CINEMATIC SCENES */}
          <section>
            <AsciiGallery />
          </section>

          {/* 5. SPOTIFY PLAYLIST: OUR LOVE STORY */}
          <section>
            <SpotifyCard />
          </section>

          {/* 6. LDR PHOTO GALLERY: UMAR & CINDI */}
          <section>
            <LdrPhotoGallery />
          </section>

          {/* 7. PHOTO TO ASCII CONVERTER */}
          <section>
            <ImageToAscii />
          </section>

          {/* FOOTER */}
          <footer className="w-full text-center py-8 border-t border-slate-800/80 mt-6 text-xs font-mono text-slate-500 space-y-2">
            <p className="flex items-center justify-center gap-1.5 text-slate-400">
              Dibuat dengan segenap cinta dari <strong className="text-rose-400">Umay</strong> untuk{" "}
              <strong className="text-rose-400">Cindi</strong> ♥
            </p>
            <p className="text-[11px] text-slate-600">
              Powered by Next.js & Tailwind CSS • 18 Days & Forever to Go
            </p>
          </footer>
        </main>
      </div>
    </PasswordGate>
  );
}
