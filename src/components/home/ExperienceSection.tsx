"use client";

import React, { useState } from "react";
import { Briefcase, GraduationCap, Users, Calendar, MapPin, Check } from "lucide-react";
import { ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experiences }) => {
  const [activeTab, setActiveTab] = useState<"all" | "work" | "education" | "organization">("all");

  const filtered =
    activeTab === "all"
      ? experiences
      : experiences.filter((e) => e.type === activeTab);

  return (
    <section id="experience" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest text-theme font-bold block mb-3">
              Professional Journey &amp; Background
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Pengalaman Kerja &amp; <span className="text-theme">Riwayat Edukasi</span>
            </h2>
            <p className="mt-3 text-base text-white/70 max-w-xl">
              Track record kepemimpinan IT lab, pengembangan sistem informasi, dan keterlibatan organisasi di bidang teknologi &amp; media kreatif.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 p-1 bg-dark-4 rounded-xl border border-white/10 text-xs">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === "all" ? "bg-theme text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setActiveTab("work")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === "work" ? "bg-theme text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Pengalaman Kerja
            </button>
            <button
              onClick={() => setActiveTab("education")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === "education" ? "bg-theme text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Pendidikan
            </button>
            <button
              onClick={() => setActiveTab("organization")}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === "organization" ? "bg-theme text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Organisasi &amp; Speaker
            </button>
          </div>
        </div>

        {/* Timeline Items */}
        <div className="space-y-6">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className="p-6 sm:p-8 rounded-2xl bg-dark-2 border border-white/10 hover:border-theme/50 transition-all duration-300 group"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-dark-4 border border-theme/30 flex items-center justify-center shrink-0 text-theme group-hover:scale-105 transition-transform">
                    {item.type === "education" ? (
                      <GraduationCap className="w-6 h-6" />
                    ) : item.type === "organization" ? (
                      <Users className="w-6 h-6" />
                    ) : (
                      <Briefcase className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-theme transition-colors">
                      {item.role}
                    </h3>
                    <div className="text-base font-semibold text-white/90 mt-0.5">
                      {item.company}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-white/50 mt-2">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-theme" />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-theme" />
                        {item.location}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-dark-4 text-[10px] uppercase font-mono tracking-wider text-theme border border-theme/20">
                        {item.type}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Responsibilities list */}
              {item.description && item.description.length > 0 && (
                <div className="mt-6 pt-6 border-t border-white/5 space-y-2.5">
                  {item.description.map((desc, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-3 text-sm text-white/70 leading-relaxed">
                      <Check className="w-4 h-4 text-theme mt-1 shrink-0" />
                      <span>{desc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
