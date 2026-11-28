"use client";

import React from "react";
import Image from "next/image";
import { Music2, Play } from "lucide-react";

const OFFICIAL_SPOTIFY_URL = "https://open.spotify.com/playlist/2dApptJHM9fLPBCkVMMafA";

export default function SpotifyCard() {
  const playlistUrl = OFFICIAL_SPOTIFY_URL;

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 sm:p-7 backdrop-blur-sm relative shadow-2xl transition-all duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#1DB954] flex items-center justify-center text-black font-bold shadow-[0_0_15px_rgba(29,185,84,0.4)] shrink-0">
            <Music2 className="w-4 h-4 fill-black text-black" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-mono flex items-center gap-2">
              OUR SPOTIFY PLAYLIST
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-400 font-mono">
              Playlist kenangan berdua: setiap lagu punya cerita tentang kita
            </p>
          </div>
        </div>
      </div>

      {/* Spotify Native Style Card (Burgundy Aesthetic) */}
      <div className="mt-5 rounded-2xl p-5 sm:p-7 bg-gradient-to-br from-[#4a0e17] via-[#2d0910] to-[#120306] border border-rose-500/20 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center md:items-end gap-6 sm:gap-8 group">
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Square Album Cover */}
        <div className="relative w-44 h-44 sm:w-52 sm:h-52 shrink-0 rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.6)] border border-white/10 group/cover">
          <Image
            src="/spotify-album-cover.png"
            alt="our love story playlist cover"
            fill
            className="object-cover transition-transform duration-500 group-hover/cover:scale-105"
            priority
          />
        </div>

        {/* Spotify Typography Details */}
        <div className="flex flex-col justify-end text-center md:text-left w-full space-y-2 sm:space-y-3">
          <div className="flex items-center justify-center md:justify-start gap-2 text-[11px] font-bold tracking-widest uppercase text-white/80 font-sans">
            <span>PUBLIC PLAYLIST</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-none font-sans drop-shadow-md">
            our love story
          </h1>

          <p className="text-white/80 text-xs sm:text-sm italic font-sans">
            every song holds a memory of us
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2 text-xs text-white/90 font-sans">
            <span className="font-bold hover:underline cursor-pointer">
              umayr and bb
            </span>
            <span>•</span>
            <span>4 saves</span>
          </div>

          {/* Quick Action Button */}
          <div className="pt-2 flex items-center justify-center md:justify-start gap-3">
            <a
              href={playlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold px-6 py-2.5 rounded-full flex items-center gap-2 text-xs sm:text-sm shadow-lg hover:scale-105 transition-all font-sans cursor-pointer"
            >
              <Play className="w-4 h-4 fill-black text-black" /> Putar di Spotify
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
