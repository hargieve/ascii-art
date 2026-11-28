"use client";

import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { soundManager } from "@/lib/sound";
import { Lock, Unlock, Key, Heart, Sparkles, Terminal, AlertCircle } from "lucide-react";

interface PasswordGateProps {
  children: React.ReactNode;
}

export default function PasswordGate({ children }: PasswordGateProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [inputPass, setInputPass] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Accepted passwords (case-insensitive)
  const validPasswords = [
    "170308",
    "17032008",
    "17-03-08",
    "17/03/08",
    "17-03-2008",
    "17/03/2008",
    "0511",
    "051126",
    "05112026",
    "5november",
    "cindy",
    "cindi",
    "18",
    "sayang",
  ];

  useEffect(() => {
    // Check if already authenticated in this session
    const authStatus = sessionStorage.getItem("umay_cindi_authenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputPass.trim().toLowerCase();

    if (validPasswords.includes(cleaned)) {
      soundManager.playLoveChime();
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 },
        colors: ["#f43f5e", "#fda4af", "#fb7185", "#38bdf8"],
      });
      sessionStorage.setItem("umay_cindi_authenticated", "true");
      setErrorMsg("");
      setIsAuthenticated(true);
    } else {
      soundManager.playTone(220, 0.4, "sawtooth");
      setIsShaking(true);
      setErrorMsg("Password salah sayang... Clue: Tanggal ulang tahun Cindy (170308)!");
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const handleLockAgain = () => {
    sessionStorage.removeItem("umay_cindi_authenticated");
    setIsAuthenticated(false);
    setInputPass("");
    setErrorMsg("");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#090a12] flex items-center justify-center font-mono text-rose-400">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 animate-pulse" />
          <span>INITIALIZING LOVE SECURITY GATEWAY...</span>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <>
        {/* Discreet lock button on top right of page */}
        <div className="fixed top-3.5 right-3 sm:top-5 sm:right-4 z-40">
          <button
            onClick={handleLockAgain}
            className="bg-slate-900/90 hover:bg-slate-800 text-slate-400 hover:text-rose-300 border border-slate-800 px-2.5 py-1 rounded-full text-[10px] font-mono flex items-center gap-1 transition-colors cursor-pointer backdrop-blur-sm"
            title="Kunci kembali website"
          >
            <Lock className="w-3 h-3 text-rose-400" />
            <span>Lock</span>
          </button>
        </div>
        {children}
      </>
    );
  }

  const ASCII_LOCK = `
         .-'''''-.
        /  .---.  \\
       |  /     \\  |
       |  |     |  |
     .-'--'-----'--'-.
    |  .-.       .-.  |
    |  | |  (♥)  | |  |
    |  '-'       '-'  |
    |    UMAY & CINDI  |
    |   PRIVATE VAULT |
     '---------------'
  `;

  return (
    <div className="min-h-screen bg-[#090a12] text-slate-100 flex flex-col items-center justify-center px-4 relative overflow-hidden font-mono selection:bg-rose-500 selection:text-white">
      {/* Background glow circles */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Lock Box */}
      <div
        className={`w-full max-w-md bg-slate-900/90 border-2 border-rose-500/50 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-[0_0_50px_rgba(244,63,94,0.3)] transition-all duration-300 ${
          isShaking ? "animate-bounce ring-2 ring-rose-500" : ""
        }`}
      >
        <div className="flex items-center justify-center gap-2 mb-2 text-rose-400 text-xs tracking-wider">
          <Terminal className="w-4 h-4 text-rose-500 animate-pulse" />
          <span>SECURITY ACCESS GATEWAY</span>
        </div>

        {/* ASCII Lock Art */}
        <div className="text-center my-3 overflow-x-auto no-scrollbar">
          <pre className="text-rose-400 text-[10px] sm:text-xs leading-tight inline-block select-none text-glow-pink font-bold">
            {ASCII_LOCK}
          </pre>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-wide">
            Private Archive for Cindi
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Website ini hanya bisa dibuka oleh pacar tersayang Umay. Masukkan password rahasia untuk masuk:
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleUnlock} className="space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-rose-400">
              <Key className="w-4 h-4" />
            </div>
            <input
              type="password"
              value={inputPass}
              onChange={(e) => {
                setInputPass(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Ketik password di sini..."
              autoFocus
              className="w-full bg-slate-950 border border-slate-700 focus:border-rose-400 text-white pl-10 pr-4 py-3 rounded-xl text-sm font-mono placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-rose-400 transition-all shadow-inner"
            />
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-950/50 border border-rose-800/60 p-2.5 rounded-lg animate-fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-bold py-3 rounded-xl text-sm font-mono shadow-[0_0_20px_rgba(244,63,94,0.4)] flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <Unlock className="w-4 h-4" />
            <span>Buka Halaman Spesial</span>
          </button>
        </form>

        {/* Clue / Hint */}
        <div className="mt-5 text-center border-t border-slate-800/80 pt-4">
          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="text-xs text-slate-400 hover:text-rose-300 underline underline-offset-4 cursor-pointer transition-colors"
          >
            {showHint ? "Sembunyikan Clue" : "💡 Butuh Clue Password?"}
          </button>

          {showHint && (
            <div className="mt-2 bg-slate-950/70 border border-slate-800 rounded-lg p-2.5 text-[11px] text-cyan-300 leading-relaxed animate-fade-in">
              Clue: Tanggal ulang tahun Cindy (<strong className="text-white">170308</strong>) 🎂💕
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 text-center text-[11px] text-slate-500">
        Umay & Cindi Archive • 18 Days & Forever
      </div>
    </div>
  );
}
