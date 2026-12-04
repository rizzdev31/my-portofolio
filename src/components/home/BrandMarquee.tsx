"use client";

import React from "react";
import { motion } from "motion/react";

interface BrandLogoItem {
  name: string;
  src: string;
  heightClass: string;
  restBrightness: number;
}

const BRAND_LOGOS: BrandLogoItem[] = [
  {
    name: "SmartLab",
    src: "/logos/clients/client-smartlab.webp",
    heightClass: "h-7 sm:h-8",
    restBrightness: 1.08,
  },
  {
    name: "Mubosta",
    src: "/logos/clients/client-mubosta.webp",
    heightClass: "h-8 sm:h-9",
    restBrightness: 1.05,
  },
  {
    name: "Kalibrasi App",
    src: "/logos/clients/client-kalibrasi.svg",
    heightClass: "h-7 sm:h-8",
    restBrightness: 1.02,
  },
  {
    name: "Amor Gaming Space",
    src: "/logos/clients/client-amor.webp",
    heightClass: "h-10 sm:h-11",
    restBrightness: 1.1,
  },
  {
    name: "RamahAnak.id",
    src: "/logos/clients/client-ramahanak.webp",
    heightClass: "h-8 sm:h-9",
    restBrightness: 1.6,
  },
  {
    name: "Ponpes An-Nur Sidoarjo",
    src: "/logos/clients/client-annur.webp",
    heightClass: "h-10 sm:h-11",
    restBrightness: 1.15,
  },
  {
    name: "An-Nur Mini Soccer",
    src: "/logos/clients/client-ams.webp",
    heightClass: "h-10 sm:h-12",
    restBrightness: 1.2,
  },
  {
    name: "Sektor Perhubungan",
    src: "/logos/clients/client-kemenhub.webp",
    heightClass: "h-10 sm:h-11",
    restBrightness: 1.5,
  },
];

export const BrandMarquee: React.FC = () => {
  return (
    <section
      aria-label="Klien dan Proyek Terkait"
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#0a0a0a]"
    >
      {/* Edge fade masks matching dark theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent"
      />

      <div className="brand-slider-container">
        <div className="brand-slider-track">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1 ? "true" : undefined}
              className="brand-slider-group"
            >
              {BRAND_LOGOS.map((logo) => (
                <motion.div
                  key={`${loopIndex}-${logo.name}`}
                  className="brand-item"
                  style={
                    {
                      "--brand-rest-brightness": logo.restBrightness,
                    } as React.CSSProperties
                  }
                  whileHover={{ scale: 1.07, y: -1 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.src}
                    alt={loopIndex === 0 ? logo.name : ""}
                    loading="lazy"
                    className={`${logo.heightClass} w-auto max-w-[165px] sm:max-w-[185px] object-contain select-none`}
                    draggable={false}
                  />
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandMarquee;
