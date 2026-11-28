"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Navigation, Clock, Radio, Sparkles } from "lucide-react";

export default function DistanceCalculator() {
  const [umayCity, setUmayCity] = useState("Jakarta");
  const [cindiCity, setCindiCity] = useState("Sidrap");
  const [distanceKm, setDistanceKm] = useState(1420);
  const [wibTime, setWibTime] = useState("");
  const [witaTime, setWitaTime] = useState("");
  const [signalAnim, setSignalAnim] = useState(0);

  // Update synchronized clocks for both timezones (WIB for Jakarta, WITA for Sidrap)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      try {
        setWibTime(
          now.toLocaleTimeString("id-ID", {
            timeZone: "Asia/Jakarta",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })
        );
        setWitaTime(
          now.toLocaleTimeString("id-ID", {
            timeZone: "Asia/Makassar",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })
        );
      } catch {
        const local = now.toLocaleTimeString("id-ID");
        setWibTime(local);
        setWitaTime(local);
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Cycle animated signal across the LDR bridge
  useEffect(() => {
    const signalTimer = setInterval(() => {
      setSignalAnim((prev) => (prev + 1) % 12);
    }, 400);
    return () => clearInterval(signalTimer);
  }, []);

  // Update distance estimation
  useEffect(() => {
    const lower = cindiCity.toLowerCase().trim();
    if (lower.includes("sidrap") || lower.includes("sidenreng") || lower.includes("makassar") || lower.includes("sulsel")) {
      setDistanceKm(1420);
    } else if (lower.includes("surabaya")) {
      setDistanceKm(665);
    } else if (lower.includes("bandung")) {
      setDistanceKm(150);
    } else if (lower.includes("jogja") || lower.includes("yogyakarta")) {
      setDistanceKm(440);
    } else if (lower.includes("bali") || lower.includes("denpasar")) {
      setDistanceKm(970);
    } else if (lower.includes("medan")) {
      setDistanceKm(1415);
    }
  }, [cindiCity]);

  // Generate ASCII bridge connecting both cities with an animated pulse
  const renderAsciiBridge = () => {
    const totalSteps = 12;
    let bridgeLine = "";
    for (let i = 0; i < totalSteps; i++) {
      if (i === signalAnim) {
        bridgeLine += "✈️";
      } else if (i === (signalAnim + 6) % totalSteps) {
        bridgeLine += "💕";
      } else {
        bridgeLine += "---";
      }
    }
    return bridgeLine;
  };

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-7 backdrop-blur-sm relative overflow-hidden shadow-2xl">
      {/* Background glow */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-rose-400 animate-pulse" />
            <h3 className="text-xl font-bold text-white tracking-wide font-mono">
              LDR TELEMETRY & DISTANCE LINK
            </h3>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            "No matter how many kilometers apart, our frequencies are locked onto each other."
          </p>
        </div>

        {/* Dual Synchronized Clock (Jakarta WIB & Sidrap WITA) */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 bg-slate-950/80 border border-slate-800 px-3 py-2 rounded-xl text-xs font-mono">
          <div className="flex items-center gap-1.5 text-rose-300">
            <Clock className="w-3.5 h-3.5 text-rose-400" />
            <span>JAKARTA: {wibTime || "11:00:00"} WIB</span>
          </div>
          <span className="hidden sm:inline text-slate-600">•</span>
          <div className="flex items-center gap-1.5 text-cyan-300">
            <span>SIDRAP: {witaTime || "12:00:00"} WITA</span>
            <span className="text-[10px] text-amber-400 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-800/60">+1 Jam</span>
          </div>
        </div>
      </div>

      {/* Interactive Location Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="bg-slate-950/60 border border-rose-500/30 rounded-xl p-4 relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-rose-500" /> BASE STATION 01 (UMAY)
            </span>
            <span className="text-[10px] bg-rose-950/80 text-rose-300 px-2 py-0.5 rounded border border-rose-800">
              TRANSMITTER • WIB
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={umayCity}
              onChange={(e) => setUmayCity(e.target.value)}
              placeholder="Umay's Location"
              className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg px-3 py-2 w-full focus:outline-none focus:border-rose-400 font-mono"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-mono">
            Status: <span className="text-emerald-400 font-semibold">● ONLINE</span> • Thinking of Cindi 24/7
          </p>
        </div>

        <div className="bg-slate-950/60 border border-cyan-500/30 rounded-xl p-4 relative">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-cyan-500" /> BASE STATION 02 (CINDI)
            </span>
            <span className="text-[10px] bg-cyan-950/80 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800">
              RECEIVER & REASON • WITA
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={cindiCity}
              onChange={(e) => setCindiCity(e.target.value)}
              placeholder="Cindi's Location"
              className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg px-3 py-2 w-full focus:outline-none focus:border-cyan-400 font-mono"
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-mono">
            Status: <span className="text-rose-400 font-semibold">● ADORED</span> • The prettiest girl alive
          </p>
        </div>
      </div>

      {/* ASCII Distance Bridge Visualizer */}
      <div className="mt-6 bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-x-auto text-center font-mono">
        <div className="text-xs text-slate-400 mb-2 flex items-center justify-center gap-2">
          <Navigation className="w-3.5 h-3.5 text-rose-400 animate-spin" />
          <span>VIRTUAL LOVE FLIGHT PATH</span>
        </div>
        
        <pre className="text-rose-400 text-[clamp(8px,2.3vw,14px)] font-bold tracking-wider sm:tracking-widest inline-block py-2 whitespace-nowrap">
          {`[ ${umayCity.toUpperCase()} ] ${renderAsciiBridge()} [ ${cindiCity.toUpperCase()} ]`}
        </pre>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mt-3 pt-3 border-t border-slate-800 text-xs font-mono">
          <div className="text-slate-300">
            Est. Distance: <span className="text-rose-400 font-bold text-sm">~{distanceKm.toLocaleString("id-ID")} KM</span>
          </div>
          <div className="text-slate-300">
            Signal Latency: <span className="text-emerald-400 font-bold">0.00ms (Instant Love)</span>
          </div>
          <div className="text-slate-300">
            Sky Coordinates: <span className="text-amber-400 font-bold">Same Moon 🌙</span>
          </div>
        </div>
      </div>

      {/* Quote Banner */}
      <div className="mt-5 text-center bg-gradient-to-r from-rose-950/20 via-rose-900/40 to-rose-950/20 border border-rose-500/20 rounded-xl p-3">
        <p className="text-xs sm:text-sm text-rose-200 italic font-mono flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          "Jarak boleh ratusan kilometer, tapi doa dan sayang Umay buat Cindi sampai tanpa jeda anjay mabar"
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
        </p>
      </div>
    </div>
  );
}
