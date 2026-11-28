"use client";

import React, { useState, useEffect } from "react";
import { Calendar, Clock, Flame, HeartHandshake, Heart } from "lucide-react";

export default function DayCounter() {
  // Official relationship start date: 5 November 2026 00:00:00 WIB
  const [elapsed, setElapsed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // 5 November 2026
    const startDate = new Date(2026, 10, 5, 0, 0, 0);

    const updateCounter = () => {
      const now = new Date();
      const diff = Math.max(0, now.getTime() - startDate.getTime());

      const seconds = Math.floor((diff / 1000) % 60);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));

      setElapsed({ days, hours, minutes, seconds });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  const totalHours = elapsed.days * 24 + elapsed.hours;
  const totalMinutes = totalHours * 60 + elapsed.minutes;

  const stats = [
    { label: "Hari Bersama", value: `${elapsed.days}`, unit: "HARI", sub: "Jadian: 5 Nov 2026" },
    { label: "Jam Berharga", value: `${totalHours}`, unit: "JAM", sub: "Penuh tawa & telepon" },
    { label: "Menit Berjalan", value: `${totalMinutes}`, unit: "MENIT", sub: "Setiap menit berharga" },
    { label: "Detik Detik Rindu", value: `${elapsed.seconds}`, unit: "DETIK", sub: "Detak jantung berdua" },
  ];

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-7 backdrop-blur-sm relative overflow-hidden shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-rose-500" />
          <h3 className="text-lg sm:text-xl font-bold text-white font-mono">
            MENSIV METRICS & TIME ELAPSED
          </h3>
        </div>
        <div className="flex items-center">
          <span className="text-[11px] sm:text-xs bg-rose-500/20 text-rose-300 border border-rose-500/40 px-3 py-1.5 rounded-full font-mono font-semibold animate-pulse flex items-center justify-center gap-1.5 text-center leading-snug">
            <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400 shrink-0" />
            <span>PACARAN SEJAK 5 NOV 2026 • {elapsed.days} HARI</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-5">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="bg-slate-950/70 border border-slate-800 hover:border-rose-500/50 transition-all duration-300 rounded-xl p-4 text-center group"
          >
            <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
              {s.label}
            </div>
            <div className="text-2xl sm:text-3xl font-black text-rose-400 font-mono tracking-tight group-hover:scale-105 transition-transform">
              {s.value}
            </div>
            <div className="text-[10px] text-rose-300/80 font-mono font-semibold mt-0.5">
              {s.unit}
            </div>
            <div className="text-[10px] text-slate-500 mt-2 border-t border-slate-800/80 pt-1.5 font-mono">
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Sweet Highlights */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="flex items-center gap-3 bg-slate-950/50 border border-slate-800/60 p-3 rounded-lg">
          <Flame className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-slate-300">
            <strong className="text-white">100+</strong> Jam Voice / Video call
          </span>
        </div>
        <div className="flex items-center gap-3 bg-slate-950/50 border border-slate-800/60 p-3 rounded-lg">
          <HeartHandshake className="w-4 h-4 text-rose-400 shrink-0" />
          <span className="text-slate-300">
            <strong className="text-white">Tak terhingga</strong> rasa sayang Umay
          </span>
        </div>
        <div className="flex items-center gap-3 bg-slate-950/50 border border-slate-800/60 p-3 rounded-lg">
          <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="text-slate-300">
            <strong className="text-white">5 Des 2026</strong> Genap 1 Bulan Mensiv
          </span>
        </div>
      </div>
    </div>
  );
}
