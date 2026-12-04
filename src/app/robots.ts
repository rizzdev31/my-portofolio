import { MetadataRoute } from "next";
import { headers } from "next/headers";
import { getPortfolioData } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const data = getPortfolioData();
  const h = headers();
  const host = h.get("x-forwarded-host") || h.get("host");
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  let baseUrl = (data.seo?.canonicalUrl || "https://rizzportfolio.com").replace(/\/$/, "");
  if (envUrl) {
    baseUrl = envUrl.replace(/\/$/, "");
  } else if (host) {
    const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
    const proto = h.get("x-forwarded-proto") || (isLocal ? "http" : "https");
    baseUrl = `${proto}://${host}`.replace(/\/$/, "");
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/login"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/admin", "/api/", "/login"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/admin", "/api/", "/login"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
