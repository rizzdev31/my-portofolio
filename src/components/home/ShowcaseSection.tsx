"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, Sparkles, X } from "lucide-react";

export const ShowcaseSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative my-20 overflow-hidden">
      {/* Video Background Banner */}
      <div className="relative w-full h-[320px] sm:h-[480px] overflow-hidden group">
        <Image
          src="/img/video-bg.png"
          alt="Video Background Showcase"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />

        {/* Center Interactive Play Button */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <button
            onClick={() => setIsPlaying(true)}
            className="w-20 h-20 rounded-full bg-theme text-white flex items-center justify-center hover:scale-110 hover:shadow-theme-glow transition-all duration-300 mb-4 group/btn"
            aria-label="Play Reel"
          >
            <Play className="w-8 h-8 fill-white ml-1 group-hover/btn:scale-110 transition-transform" />
          </button>
          <span className="text-sm uppercase tracking-widest font-extrabold text-white">
            Watch Digital Reel &amp; Motion Showcase
          </span>
          <span className="text-xs text-white/60 mt-1">
            Curated visual experiments, system implementations &amp; motion graphics
          </span>
        </div>
      </div>

      {/* Marquee Stroke Ticker Strip */}
      <div className="py-14 bg-dark-3 border-y border-white/5 overflow-hidden">
        <div className="flex w-[200%] animate-marquee items-center gap-12 select-none">
          {[
            "IT SYSTEM ARCHITECT",
            "FULL STACK WEB",
            "MOTION GRAPHICS",
            "BRAND STRATEGY",
            "CREATIVE TECH",
            "EXPERIENCE DESIGN",
            "DATA MINING",
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0">
              <span className="text-3xl sm:text-5xl font-black uppercase text-stroke hover:text-theme transition-all duration-300">
                {item}
              </span>
              <span className="text-theme text-xl">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {isPlaying && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-dark-2 rounded-2xl overflow-hidden border border-white/20">
            <button
              onClick={() => setIsPlaying(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-dark/80 text-white hover:text-theme flex items-center justify-center border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video w-full">
              <video autoPlay controls className="w-full h-full object-contain">
                <source src="/img/hero-bg.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
