"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Disc, Upload, Heart, SkipForward, SkipBack } from "lucide-react";

interface Track {
  title: string;
  artist: string;
  src: string;
}

const DEFAULT_PLAYLIST: Track[] = [
  {
    title: "Merry Christmas, Please Don't Call",
    artist: "Bleachers",
    src: "/bleachers.webm",
  },
];

export default function AudioPlayer() {
  const [playlist, setPlaylist] = useState<Track[]>(DEFAULT_PLAYLIST);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [beat, setBeat] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const currentTrack = playlist[currentTrackIndex] || playlist[0];

  // Set initial volume & auto-start on mount / first interaction
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;

    // Try auto-play immediately
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Autoplay blocked by browser policy until user gesture
        setIsPlaying(false);
      });

    // Auto-play on first click/touch/interaction anywhere on page
    const handleFirstGesture = () => {
      if (audio) {
        audio.play().then(() => setIsPlaying(true)).catch(() => {});
      }
      window.removeEventListener("click", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
      window.removeEventListener("scroll", handleFirstGesture);
    };

    window.addEventListener("click", handleFirstGesture);
    window.addEventListener("touchstart", handleFirstGesture);
    window.addEventListener("scroll", handleFirstGesture);

    return () => {
      window.removeEventListener("click", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
      window.removeEventListener("scroll", handleFirstGesture);
    };
  }, []);

  // Visualizer beat animation when playing
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setBeat((prev) => (prev + 1) % 16);
      }, 150);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  // When track index changes, play new track
  const changeTrack = (index: number) => {
    const newIndex = (index + playlist.length) % playlist.length;
    setCurrentTrackIndex(newIndex);
    if (audioRef.current) {
      audioRef.current.src = playlist[newIndex].src;
      audioRef.current.currentTime = 0;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const handleNext = () => {
    changeTrack(currentTrackIndex + 1);
  };

  const handlePrev = () => {
    changeTrack(currentTrackIndex - 1);
  };

  // Ensure music is always playing
  const ensurePlay = () => {
    if (!audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => console.log("Play request:", err));
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
      audioRef.current.play().catch(() => {});
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (volume > 0) {
      audioRef.current.volume = 0;
      setVolume(0);
    } else {
      audioRef.current.volume = 0.8;
      setVolume(0.8);
      audioRef.current.play().catch(() => {});
    }
  };

  const handleCustomAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const newTrack: Track = {
      title: file.name.replace(/\.[^/.]+$/, ""),
      artist: "Custom Audio",
      src: url,
    };
    const updated = [...playlist, newTrack];
    setPlaylist(updated);
    setCurrentTrackIndex(updated.length - 1);

    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.volume = volume;
      audioRef.current.play().then(() => setIsPlaying(true));
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Generate ASCII music visualizer bars
  const visualizerBars = () => {
    if (!isPlaying) return " ▂▃▂  ";
    const bars = [" ", "▂", "▃", "▄", "▅", "▆", "▇", "█"];
    let result = "";
    for (let i = 0; i < 6; i++) {
      const idx = (beat + i * 3) % bars.length;
      result += bars[idx];
    }
    return result;
  };

  return (
    <>
      {/* Native HTML5 Audio Element with Auto Next / Loop */}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        autoPlay
        loop={playlist.length === 1}
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onEnded={playlist.length > 1 ? handleNext : undefined}
      />

      {/* Floating Retro Cyber Romantic Music Bar (Continuous Play Mode) */}
      <div className="fixed bottom-3 left-3 right-3 sm:left-auto sm:bottom-4 sm:right-4 z-50 bg-slate-900/95 backdrop-blur-md border border-rose-500/50 hover:border-rose-400 rounded-2xl p-2.5 px-3 sm:px-4 sm:py-3 shadow-[0_0_25px_rgba(244,63,94,0.35)] flex items-center justify-between sm:justify-start gap-2.5 sm:gap-3 text-xs sm:text-sm font-mono transition-all duration-300">
        
        {/* Continuous Playing Icon Badge (Always Playing / Non-stop) */}
        <button
          onClick={ensurePlay}
          className="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 bg-rose-500 text-white shadow-[0_0_16px_rgba(244,63,94,0.9)] animate-pulse transition-transform hover:scale-105 cursor-pointer"
          title="Lagu berputar non-stop untuk Umay & Cindi"
        >
          <Disc className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" />
        </button>

        {/* Previous Track Button (if playlist has multiple songs) */}
        {playlist.length > 1 && (
          <button
            onClick={handlePrev}
            className="text-slate-400 hover:text-rose-300 p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            title="Lagu Sebelumnya"
          >
            <SkipBack className="w-4 h-4" />
          </button>
        )}

        {/* Track Info & Progress */}
        <div className="flex flex-col flex-1 min-w-0 sm:min-w-[180px] sm:max-w-[270px]">
          <div className="flex items-center justify-between gap-1.5">
            <span className="font-semibold text-rose-200 truncate">
              {currentTrack.title}
            </span>
            {playlist.length > 1 && (
              <span className="text-[9px] text-rose-400 bg-rose-950/70 border border-rose-800/80 px-1.5 py-0.2 rounded font-mono shrink-0">
                {currentTrackIndex + 1}/{playlist.length}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 mt-0.5">
            <span className="text-cyan-300 truncate font-mono flex items-center gap-1">
              <Heart className="w-2.5 h-2.5 fill-rose-400 text-rose-400 shrink-0" />
              {currentTrack.artist}
            </span>
            <span className="text-rose-400 font-bold ml-1.5 shrink-0 tracking-wider">
              {visualizerBars()}
            </span>
          </div>

          {/* Mini progress line */}
          <div className="flex items-center gap-1.5 text-[9px] text-slate-400 mt-1">
            <span>{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration || 100}
              step="1"
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-1 accent-rose-500 bg-slate-800 rounded-lg cursor-pointer"
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Next Track Button (if playlist has multiple songs) */}
        {playlist.length > 1 && (
          <button
            onClick={handleNext}
            className="text-slate-400 hover:text-rose-300 p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            title="Lagu Berikutnya"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        )}

        {/* Volume & Mute Controls */}
        <div className="hidden sm:flex items-center gap-1.5 ml-1 border-l border-slate-700 pl-3">
          <button
            onClick={toggleMute}
            className="text-slate-400 hover:text-rose-300 transition-colors cursor-pointer"
            title={volume === 0 ? "Unmute" : "Mute"}
          >
            {volume === 0 ? (
              <VolumeX className="w-4 h-4 text-slate-500" />
            ) : (
              <Volume2 className="w-4 h-4 text-rose-400" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolumeChange}
            className="w-16 h-1 accent-rose-500 bg-slate-700 rounded-lg cursor-pointer"
            title={`Volume: ${Math.round(volume * 100)}%`}
          />
        </div>

        {/* Upload Custom Audio File */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="text-slate-400 hover:text-rose-300 p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          title="Ganti / Upload audio file sendiri"
        >
          <Upload className="w-3.5 h-3.5" />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          onChange={handleCustomAudioUpload}
          className="hidden"
        />
      </div>
    </>
  );
}
