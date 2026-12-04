"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play, Download, Sparkles, Film } from "lucide-react";
import { ProfileData, RemotionBannerConfig } from "@/types/portfolio";
import { InteractiveBannerPlayer } from "@/remotion/InteractiveBannerPlayer";

interface BannerSectionProps {
  profile: ProfileData;
  bannerConfig: RemotionBannerConfig;
}

export const BannerSection: React.FC<BannerSectionProps> = ({
  profile,
  bannerConfig,
}) => {
  const [activeTab, setActiveTab] = useState<"remotion" | "video">("remotion");
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <section id="home" className="relative pt-12 pb-24 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-theme/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-theme/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Big Bold Typography & CTA */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-dark-4 border border-theme/30 text-xs font-semibold text-theme tracking-wide mb-6">
              <span className="w-2 h-2 rounded-full bg-theme animate-ping" />
              <span>{profile.role}</span>
            </div>

            {/* Giant Title matching reference design */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                CREATIVE IT &amp;
              </h1>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="relative w-12 sm:w-16 h-12 sm:h-16 flex items-center justify-center">
                  <Image
                    src="/img/arrow-top-icon.png"
                    alt="Arrow Icon"
                    width={64}
                    height={64}
                    className="object-contain"
                  />
                </div>
                <span className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-theme leading-[1.08]">
                  MOTION DEV
                </span>
              </div>
            </div>

            {/* Bio summary from CV */}
            <p className="mt-8 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
              Halo, saya <span className="text-white font-semibold">{profile.name}</span> ({profile.brandName}). Mahasiswa S1 Informatika UMSIDA yang berfokus pada infrastruktur sistem informasi, pengembangan web full-stack, desain branding visual, dan motion graphics profesional.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#portfolio" className="btn-1">
                <span>Explore Works</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  download="CV-Muhammad-Nur-Rifqi-Baharis.pdf"
                  className="btn-2"
                >
                  <Download className="w-4 h-4 text-theme" />
                  <span>Download CV</span>
                </a>
              )}

              <a href="#contact" className="btn-2">
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Micro Credentials */}
            <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-white/60">
              <div>
                <span className="block text-white font-bold text-base">BPTD Kemenhub</span>
                <span>Staff Sistem Informasi</span>
              </div>
              <div>
                <span className="block text-white font-bold text-base">Annur Sidoarjo</span>
                <span>Head of IT &amp; Lab</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-theme font-bold text-base">S1 Informatika</span>
                <span>Univ. Muhammadiyah Sidoarjo</span>
              </div>
            </div>
          </div>

          {/* Right Column: Remotion Live Interactive Banner Canvas */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* View Switcher Tabs (Remotion Canvas vs Reference Reel Video) */}
            <div className="flex items-center gap-2 p-1 bg-dark-4 border border-white/10 rounded-xl mb-4 self-center lg:self-end text-xs">
              <button
                onClick={() => setActiveTab("remotion")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activeTab === "remotion"
                    ? "bg-theme text-white shadow-md shadow-theme/30"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Remotion 4.0 Motion</span>
              </button>
              <button
                onClick={() => setActiveTab("video")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                  activeTab === "video"
                    ? "bg-theme text-white shadow-md shadow-theme/30"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>Reference Reel</span>
              </button>
            </div>

            {/* Main Interactive Showcase Box */}
            <div className="w-full relative">
              {activeTab === "remotion" ? (
                <InteractiveBannerPlayer
                  headlineText={bannerConfig.headlineText}
                  subText={bannerConfig.subText}
                  accentColor={bannerConfig.accentColor}
                  tickerItems={bannerConfig.tickerItems}
                />
              ) : (
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-dark-3 group">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src="/img/hero-bg.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-dark/40 flex items-center justify-center">
                    <button
                      onClick={() => setIsVideoModalOpen(true)}
                      className="w-16 h-16 rounded-full bg-theme/90 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-theme/40"
                    >
                      <Play className="w-6 h-6 fill-white ml-1" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Sub-caption below banner */}
            <p className="text-[11px] text-white/50 text-center mt-3 font-mono">
              ★ Animated dynamically with exact Remotion 4.0.540 &amp; Framer Motion
            </p>
          </div>
        </div>
      </div>

      {/* Video Modal if opened */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-dark rounded-2xl overflow-hidden border border-white/20">
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-dark/80 text-white hover:text-theme flex items-center justify-center border border-white/10"
            >
              ✕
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
