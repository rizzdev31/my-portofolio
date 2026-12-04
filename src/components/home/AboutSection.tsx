"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ProfileData, MetricItem } from "@/types/portfolio";

interface AboutSectionProps {
  profile: ProfileData;
  metrics: MetricItem[];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile, metrics }) => {
  return (
    <section id="about" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Row with Arrow 2 from reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 hidden lg:flex justify-start">
            <div className="relative w-28 h-28 opacity-80 hover:opacity-100 transition-opacity">
              <Image
                src="/img/arrow-top-icon-2.png"
                alt="Arrow Decorative"
                width={112}
                height={112}
                className="object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-9">
            <span className="text-xs uppercase tracking-widest text-theme font-bold block mb-3">
              About Muhammad Nur Rifqi Baharis
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Mengintegrasikan Infrastruktur IT Handal dengan{" "}
              <span className="text-theme">Sentuhan Kreatif &amp; Visual Modern</span> untuk Solusi Digital Berkelanjutan.
            </h2>
          </div>
        </div>

        {/* Content & Counter Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-center">
          {/* Detailed CV Bio */}
          <div className="lg:col-span-5 space-y-6 text-white/75 text-base sm:text-lg leading-relaxed">
            <p>
              {profile.bio}
            </p>
            <div className="pt-2 space-y-3">
              <div className="flex items-center gap-3 text-sm text-white/90">
                <CheckCircle2 className="w-5 h-5 text-theme shrink-0" />
                <span>Pengelolaan Lab &amp; Sistem IT Terpusat (BPTD Jatim &amp; Annur)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/90">
                <CheckCircle2 className="w-5 h-5 text-theme shrink-0" />
                <span>Modern Web &amp; CMS Development (Next.js, React, Laravel, TypeScript)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/90">
                <CheckCircle2 className="w-5 h-5 text-theme shrink-0" />
                <span>Motion Graphics &amp; Video Production (After Effects &amp; Premiere Pro)</span>
              </div>
            </div>
          </div>

          {/* Metric Stats Cards matching reference design */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {metrics.map((metric) => (
                <div
                  key={metric.id}
                  className="p-6 sm:p-8 rounded-2xl bg-dark-2 border border-white/10 hover:border-theme/50 transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="flex items-baseline gap-1 text-3xl sm:text-5xl font-black text-white group-hover:text-theme transition-colors">
                    <span>{metric.value}</span>
                    <span className="text-theme">{metric.suffix || "+"}</span>
                  </div>
                  <h4 className="mt-2 text-sm sm:text-base font-semibold text-white">
                    {metric.label}
                  </h4>
                  <p className="mt-1 text-xs text-white/50">
                    {metric.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-end">
              <a href="#services" className="btn-2">
                <span>Explore Specialized Services</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
