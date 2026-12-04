"use client";

import React from "react";
import { ArrowUpRight, Server, Code2, Palette, Film, Check } from "lucide-react";
import { ServiceItem } from "@/types/portfolio";

interface ServicesSectionProps {
  services: ServiceItem[];
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case "Server":
        return <Server className="w-8 h-8 text-theme" />;
      case "Code2":
        return <Code2 className="w-8 h-8 text-theme" />;
      case "Palette":
        return <Palette className="w-8 h-8 text-theme" />;
      case "Film":
        return <Film className="w-8 h-8 text-theme" />;
      default:
        return <Code2 className="w-8 h-8 text-theme" />;
    }
  };

  return (
    <section id="services" className="py-28 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest text-theme font-bold block mb-3">
                What Services We Provide
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Layanan Terpadu IT &amp;{" "}
                <span className="text-theme">Kreatif Digital</span> untuk Akselerasi Bisnis &amp; Institusi
              </h2>
              <p className="mt-6 text-base text-white/70 leading-relaxed max-w-md">
                Menggabungkan kapabilitas teknis sistem komputer dengan standar estetika desain tinggi untuk menghasilkan solusi digital yang fungsional, teruji, dan berdaya pikat.
              </p>
            </div>

            {/* Decorative Vector Path from reference design */}
            <div className="hidden lg:block pt-12">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="240"
                height="240"
                viewBox="0 0 308 309"
                fill="none"
                className="opacity-20 hover:opacity-40 transition-opacity"
              >
                <path
                  d="M252.5 95.9083V94.6987L251.646 95.5552L39.5981 308.214L0.706044 269.196L212.756 56.5349L213.607 55.6818H212.402H0.5V0.5H307.5V308.5H252.5V95.9083Z"
                  stroke="#ff6a16"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          {/* Right Column: 4 Service Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((item, index) => (
              <div
                key={item.id}
                className="p-8 rounded-2xl bg-dark-2 border border-white/10 hover:border-theme/60 transition-all duration-300 group flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50"
              >
                <div>
                  <div className="w-14 h-14 rounded-xl bg-dark-4 border border-theme/20 flex items-center justify-center mb-6 group-hover:border-theme group-hover:scale-105 transition-all">
                    {getIcon(item.iconName)}
                  </div>

                  <span className="text-xs font-mono text-white/40 mb-2 block">
                    0{index + 1} // CAPABILITY
                  </span>

                  <h3 className="text-xl font-bold text-white group-hover:text-theme transition-colors leading-snug mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-white/70 leading-relaxed mb-6">
                    {item.shortDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 space-y-2">
                  {item.deliverables.slice(0, 3).map((d, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-xs text-white/60">
                      <Check className="w-3.5 h-3.5 text-theme shrink-0" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
