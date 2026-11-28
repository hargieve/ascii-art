"use client";

import React, { useState } from "react";
import { WHATSAPP_COPYABLE_CARDS } from "@/lib/ascii-art";
import { soundManager } from "@/lib/sound";
import { MessageSquare, Copy, Check, Send, Sparkles } from "lucide-react";

export default function CopyableSnippets() {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    soundManager.playTone(700, 0.4);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-7 backdrop-blur-sm relative shadow-2xl">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-xl font-bold text-white font-mono flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-400" />
            WHATSAPP & CHAT ASCII SNIPPETS
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono mt-1">
            Tinggal 1-klik salin dan kirim langsung ke chat WhatsApp Cindi!
          </p>
        </div>
        <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full font-mono flex items-center gap-1.5">
          <Send className="w-3.5 h-3.5 text-emerald-400" /> Ready to Send
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
        {WHATSAPP_COPYABLE_CARDS.map((card, idx) => (
          <div
            key={idx}
            className="bg-slate-950/80 border border-slate-800 hover:border-emerald-500/40 rounded-xl p-4 flex flex-col justify-between transition-all duration-300 group"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-semibold text-rose-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  {card.title}
                </span>
                <button
                  onClick={() => handleCopy(card.text, idx)}
                  className="bg-slate-800 group-hover:bg-emerald-600 text-slate-300 group-hover:text-white px-2.5 py-1 rounded-lg text-xs font-mono flex items-center gap-1 transition-colors"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="w-3 h-3 text-white" />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="bg-slate-900/90 text-slate-200 p-3 rounded-lg text-[11px] sm:text-xs font-mono whitespace-pre-wrap leading-relaxed border border-slate-800/80 select-all max-h-48 overflow-y-auto">
                {card.text}
              </pre>
            </div>

            <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <span>Cocok untuk WA / Telegram / DM</span>
              <button
                onClick={() => handleCopy(card.text, idx)}
                className="text-emerald-400 hover:underline"
              >
                Copy snippet →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
