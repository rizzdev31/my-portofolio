"use client";

import React from "react";
import { SkillCategory } from "@/types/portfolio";
import { Cpu, Terminal, Award } from "lucide-react";

interface SkillsSectionProps {
  categories: SkillCategory[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ categories }) => {
  return (
    <section id="skills" className="py-24 border-t border-white/5 relative bg-dark-3/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-theme font-bold block mb-3">
            Core Competencies &amp; Toolkit
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Keahlian Teknis &amp; <span className="text-theme">Perangkat Lunak</span>
          </h2>
          <p className="mt-3 text-base text-white/70">
            Daftar penguasaan teknologi web, alat desain visual, serta keahlian administrasi infrastruktur sistem komputer.
          </p>
        </div>

        {/* 3 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-dark-2 border border-white/10 hover:border-theme/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-dark-4 border border-theme/30 flex items-center justify-center text-theme">
                    {idx === 0 ? (
                      <Terminal className="w-5 h-5" />
                    ) : idx === 1 ? (
                      <Cpu className="w-5 h-5" />
                    ) : (
                      <Award className="w-5 h-5" />
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white">{cat.category}</h3>
                </div>

                <div className="space-y-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="text-white/80">{skill.name}</span>
                        <span className="text-theme font-mono">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-dark-4 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-theme to-theme-light rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 text-[11px] text-white/40 font-mono text-center">
                VERIFIED BY PORTFOLIO REPOSITORIES
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
