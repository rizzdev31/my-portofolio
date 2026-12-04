"use client";

import React, { useEffect, useState } from "react";
import { Player } from "@remotion/player";
import { MotionBannerComposition, MotionBannerProps } from "./MotionBannerComposition";
import { Play, Pause, Sparkles, RefreshCw } from "lucide-react";

export interface InteractiveBannerPlayerProps extends MotionBannerProps {
  className?: string;
}

export const InteractiveBannerPlayer: React.FC<InteractiveBannerPlayerProps> = ({
  headlineText,
  subText,
  accentColor = "#ff6a16",
  tickerItems,
  className = "",
}) => {
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={`relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-dark-2 border border-borderMuted flex items-center justify-center overflow-hidden ${className}`}
      >
        <div className="flex flex-col items-center gap-3 text-white/50">
          <div className="w-8 h-8 rounded-full border-2 border-theme border-t-transparent animate-spin" />
          <p className="text-xs uppercase tracking-widest font-mono">Loading Remotion Engine...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative group rounded-2xl overflow-hidden border border-borderMuted bg-dark-3 shadow-2xl transition-all duration-300 hover:border-theme/60 ${className}`}>
      {/* Remotion Live Canvas */}
      <div className="w-full aspect-[16/10] sm:aspect-[16/9]">
        <Player
          component={MotionBannerComposition}
          inputProps={{
            headlineText,
            subText,
            accentColor,
            tickerItems,
          }}
          durationInFrames={180}
          compositionWidth={800}
          compositionHeight={480}
          fps={30}
          loop
          autoPlay
          style={{
            width: "100%",
            height: "100%",
          }}
          controls={false}
        />
      </div>

      {/* Interactive Controls Overlay */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-dark/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-xs text-white">
        <span className="flex items-center gap-1.5 text-theme font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Remotion 4.0
        </span>
        <span className="text-white/30">|</span>
        <span className="text-white/70">Interactive Canvas</span>
      </div>
    </div>
  );
};

export default InteractiveBannerPlayer;
