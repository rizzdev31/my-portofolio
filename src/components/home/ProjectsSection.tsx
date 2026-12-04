"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Tag } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = [
    "All",
    "IT System & Web",
    "Full Stack Web & IT",
    "Brand & Visual",
    "Motion & Video",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (p) =>
            p.category.toLowerCase().includes(activeFilter.toLowerCase()) ||
            p.tags.some((t) => t.toLowerCase().includes(activeFilter.toLowerCase()))
        );

  return (
    <section id="portfolio" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest text-theme font-bold block mb-3">
              Selected Works &amp; Case Studies
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Karya Terpilih <span className="text-theme">Teknologi &amp; Desain</span>
            </h2>
            <p className="mt-3 text-base text-white/70 max-w-xl">
              Proyek nyata dalam pengelolaan sistem informasi, perancangan web responsif, identitas visual merk, serta motion storytelling.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === cat
                    ? "bg-theme text-white shadow-md shadow-theme/30"
                    : "bg-dark-2 text-white/70 hover:text-white border border-white/10 hover:border-theme/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid matching reference layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-dark-2 border border-white/10 overflow-hidden group hover:border-theme/60 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black"
            >
              {/* Project Image Box with Hover Scale */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-dark-4">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                {/* Top Year Badge */}
                <div className="absolute top-3 left-3 bg-dark/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-mono text-white/90 border border-white/10">
                  {project.year}
                </div>

                {/* Top Category Badge */}
                <div className="absolute top-3 right-3 bg-theme/90 text-white px-3 py-1 rounded-full text-[11px] font-semibold">
                  {project.category}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <span className="text-xs text-white/50 block mb-1">
                    Client: {project.client}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-theme transition-colors leading-snug mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/70 line-clamp-3 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-dark-4 text-[10px] text-white/70 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-theme font-medium flex items-center gap-1 group-hover:underline">
                      View Project Details
                    </span>
                    <div className="w-8 h-8 rounded-full bg-dark-4 border border-white/10 flex items-center justify-center text-white group-hover:bg-theme group-hover:border-theme transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
