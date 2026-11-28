"use client";

import React, { useEffect, useRef } from "react";

export default function StarryBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Stars data
    const stars: { x: number; y: number; size: number; alpha: number; speed: number; symbol: string }[] = [];
    const symbols = ["*", ".", "+", "°", "♥", "✧"];

    for (let i = 0; i < 90; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 8 + 8,
        alpha: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.02 + 0.005,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = "12px monospace";

      stars.forEach((star) => {
        star.alpha += star.speed;
        if (star.alpha > 0.8 || star.alpha < 0.15) {
          star.speed = -star.speed;
        }

        ctx.fillStyle = star.symbol === "♥" 
          ? `rgba(244, 63, 94, ${star.alpha})`
          : `rgba(226, 232, 240, ${star.alpha * 0.6})`;

        ctx.fillText(star.symbol, star.x, star.y);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70"
    />
  );
}
