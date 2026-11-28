"use client";

import React, { useState } from "react";
import Image from "next/image";
import { soundManager } from "@/lib/sound";
import { Camera, Heart, MapPin, Shuffle, X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface PhotoItem {
  id: string;
  src: string;
  person: "Umay" | "Cindi";
  city: string;
  caption: string;
}

const UMAR_PHOTOS: PhotoItem[] = [
  { id: "u1", src: "/photos/umar-1.jpg", person: "Umay", city: "Jakarta", caption: "Umay • Jakarta" },
  { id: "u2", src: "/photos/umar-2.jpg", person: "Umay", city: "Jakarta", caption: "Umay • Jakarta" },
  { id: "u3", src: "/photos/umar-3.jpg", person: "Umay", city: "Jakarta", caption: "Umay • Jakarta" },
  { id: "u4", src: "/photos/umar-4.jpg", person: "Umay", city: "Jakarta", caption: "Umay • Jakarta" },
  { id: "u5", src: "/photos/umar-5.jpg", person: "Umay", city: "Madinah", caption: "Umay • Masjid Nabawi" },
];

const CINDI_PHOTOS: PhotoItem[] = [
  { id: "c1", src: "/photos/cindy-1.jpg", person: "Cindi", city: "Sidrap", caption: "Cindi • Sidrap" },
  { id: "c2", src: "/photos/cindy-2.jpg", person: "Cindi", city: "Sidrap", caption: "Cindi • Sidrap" },
  { id: "c3", src: "/photos/cindy-3.jpg", person: "Cindi", city: "Sidrap", caption: "Cindi • Sidrap" },
  { id: "c4", src: "/photos/cindy-4.jpg", person: "Cindi", city: "Sidrap", caption: "Cindi • Sidrap" },
  { id: "c5", src: "/photos/cindy-5.jpg", person: "Cindi", city: "Sidrap", caption: "Cindi • Sidrap" },
];

// Interleave photos for the "All" tab so Umay & Cindi alternate nicely
const ALL_PHOTOS: PhotoItem[] = UMAR_PHOTOS.flatMap((u, i) => [u, CINDI_PHOTOS[i]]);

export default function LdrPhotoGallery() {
  const [filter, setFilter] = useState<"all" | "umay" | "cindi">("all");
  const [umarPairIdx, setUmarPairIdx] = useState(0);
  const [cindiPairIdx, setCindiPairIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const displayedPhotos =
    filter === "all" ? ALL_PHOTOS : filter === "umay" ? UMAR_PHOTOS : CINDI_PHOTOS;

  const handleNextPair = () => {
    soundManager.playTone(587.33, 0.3);
    setUmarPairIdx((prev) => (prev + 1) % UMAR_PHOTOS.length);
    setCindiPairIdx((prev) => (prev + 1) % CINDI_PHOTOS.length);
  };

  const handleShufflePair = () => {
    soundManager.playLoveChime();
    setUmarPairIdx(Math.floor(Math.random() * UMAR_PHOTOS.length));
    setCindiPairIdx(Math.floor(Math.random() * CINDI_PHOTOS.length));
  };

  const currentUmar = UMAR_PHOTOS[umarPairIdx];
  const currentCindi = CINDI_PHOTOS[cindiPairIdx];

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-7 backdrop-blur-sm relative shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white font-mono flex items-center gap-2">
            <Camera className="w-5 h-5 text-rose-500 shrink-0" />
            <span>TWO CITIES, ONE ALBUM (LDR GALLERY)</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono mt-1">
            Kumpulan foto Umay (Jakarta) & Cindi (Sidrap) walau terpisah jarak 1.420 km 💕
          </p>
        </div>

        <button
          onClick={handleShufflePair}
          className="self-start sm:self-auto bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>Acak Pasangan Foto</span>
        </button>
      </div>

      {/* LDR Split-Screen Side-by-Side Frame */}
      <div className="mt-5 bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3.5 sm:p-5 relative overflow-hidden">
        <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-rose-300 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>SIDE-BY-SIDE LDR FRAME</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 items-center relative">
          {/* Left: Umay */}
          <div
            onClick={() => setUmarPairIdx((prev) => (prev + 1) % UMAR_PHOTOS.length)}
            className="relative aspect-[3/4] rounded-xl overflow-hidden border-2 border-rose-500/40 shadow-lg cursor-pointer group"
            title="Klik untuk ganti foto Umay"
          >
            <Image
              src={currentUmar.src}
              alt={currentUmar.caption}
              fill
              sizes="(max-width: 768px) 45vw, 300px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5 sm:p-3">
              <div className="flex items-center gap-1 text-[10px] sm:text-xs font-mono font-bold text-rose-300">
                <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
                <span className="truncate">{currentUmar.caption}</span>
              </div>
            </div>
          </div>

          {/* Center Floating Heart Connector */}
          <button
            onClick={handleNextPair}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-slate-950 border-2 border-rose-500 flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.8)] hover:scale-110 transition-transform cursor-pointer"
            title="Ganti pasangan foto"
          >
            <Heart className="w-4 h-4 sm:w-6 sm:h-6 fill-rose-500 text-rose-500 animate-pulse" />
          </button>

          {/* Right: Cindi */}
          <div
            onClick={() => setCindiPairIdx((prev) => (prev + 1) % CINDI_PHOTOS.length)}
            className="relative aspect-[3/4] rounded-xl overflow-hidden border-2 border-cyan-500/40 shadow-lg cursor-pointer group"
            title="Klik untuk ganti foto Cindi"
          >
            <Image
              src={currentCindi.src}
              alt={currentCindi.caption}
              fill
              sizes="(max-width: 768px) 45vw, 300px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5 sm:p-3 text-right">
              <div className="flex items-center justify-end gap-1 text-[10px] sm:text-xs font-mono font-bold text-cyan-300">
                <span className="truncate">{currentCindi.caption}</span>
                <MapPin className="w-3 h-3 text-cyan-400 shrink-0" />
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-[10px] sm:text-xs text-slate-500 font-mono mt-3">
          Tap foto kiri/kanan atau ikon ❤️ di tengah untuk mengganti pasangan foto
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto py-4 no-scrollbar">
        <button
          onClick={() => setFilter("all")}
          className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold whitespace-nowrap transition-all cursor-pointer ${
            filter === "all"
              ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
              : "bg-slate-950/70 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          ✨ Semua Foto ({ALL_PHOTOS.length})
        </button>
        <button
          onClick={() => setFilter("umay")}
          className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold whitespace-nowrap transition-all cursor-pointer ${
            filter === "umay"
              ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
              : "bg-slate-950/70 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          📍 Umay ({UMAR_PHOTOS.length})
        </button>
        <button
          onClick={() => setFilter("cindi")}
          className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold whitespace-nowrap transition-all cursor-pointer ${
            filter === "cindi"
              ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30"
              : "bg-slate-950/70 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          📍 Cindi ({CINDI_PHOTOS.length})
        </button>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
        {displayedPhotos.map((photo, idx) => (
          <div
            key={photo.id}
            onClick={() => setLightboxIdx(idx)}
            className={`relative aspect-[3/4] rounded-xl overflow-hidden border cursor-pointer group transition-all duration-300 hover:scale-[1.03] ${
              photo.person === "Umay"
                ? "border-rose-500/30 hover:border-rose-400"
                : "border-cyan-500/30 hover:border-cyan-400"
            }`}
          >
            <Image
              src={photo.src}
              alt={photo.caption}
              fill
              sizes="(max-width: 640px) 45vw, (max-width: 768px) 30vw, 200px"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-2.5">
              <span
                className={`inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                  photo.person === "Umay"
                    ? "bg-rose-500/80 text-white"
                    : "bg-cyan-500/85 text-slate-950"
                }`}
              >
                {photo.caption}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && displayedPhotos[lightboxIdx] && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightboxIdx(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-slate-900/80 p-2 rounded-full border border-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + displayedPhotos.length) % displayedPhotos.length);
            }}
            className="absolute left-3 sm:left-6 text-white/80 hover:text-white bg-slate-900/80 p-2.5 rounded-full border border-slate-700 cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm sm:max-w-md aspect-[3/4] rounded-2xl overflow-hidden border-2 border-rose-500/50 shadow-2xl"
          >
            <Image
              src={displayedPhotos[lightboxIdx].src}
              alt={displayedPhotos[lightboxIdx].caption}
              fill
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 text-center">
              <span className="text-sm font-mono font-bold text-white">
                {displayedPhotos[lightboxIdx].caption}
              </span>
              <span className="block text-[11px] font-mono text-slate-300 mt-0.5">
                {lightboxIdx + 1} / {displayedPhotos.length}
              </span>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % displayedPhotos.length);
            }}
            className="absolute right-3 sm:right-6 text-white/80 hover:text-white bg-slate-900/80 p-2.5 rounded-full border border-slate-700 cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
