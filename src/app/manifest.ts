import { MetadataRoute } from "next";
import { getPortfolioData } from "@/lib/storage";

export default function manifest(): MetadataRoute.Manifest {
  const data = getPortfolioData();
  const themeColor = data.bannerConfig?.accentColor || "#ff6a16";

  return {
    name: `${data.profile.name} — Portfolio & IT System Specialist`,
    short_name: data.profile.brandName || "RIZZ",
    description:
      data.seo?.metaDescription ||
      data.profile.shortBio ||
      "Official Portfolio and Showcase of Muhammad Nur Rifqi Baharis (RIZZ)",
    start_url: "/",
    display: "standalone",
    background_color: "#070709",
    theme_color: themeColor,
    icons: [
      {
        src: "/logos/logo-rizz.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/logos/logo-rizz.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
