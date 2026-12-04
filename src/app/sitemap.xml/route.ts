import { NextRequest, NextResponse } from "next/server";
import { getPortfolioData } from "@/lib/storage";
import { BLOG_POSTS } from "@/data/blogPosts";

export const dynamic = "force-dynamic";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function resolveBaseUrl(request: NextRequest, fallbackUrl: string): string {
  const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envSiteUrl) {
    return envSiteUrl.replace(/\/$/, "");
  }

  const forwardedHost = request.headers.get("x-forwarded-host");
  const host = forwardedHost || request.headers.get("host");
  if (host) {
    const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
    const proto =
      request.headers.get("x-forwarded-proto") || (isLocal ? "http" : "https");
    return `${proto}://${host}`.replace(/\/$/, "");
  }

  return fallbackUrl.replace(/\/$/, "");
}

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  priority: string;
  images?: { loc: string; title: string }[];
}

export async function GET(request: NextRequest) {
  const data = getPortfolioData();
  const baseUrl = resolveBaseUrl(
    request,
    data.seo?.canonicalUrl || "https://rizzportfolio.com"
  );
  const nowIso = new Date().toISOString();

  const entries: SitemapEntry[] = [
    {
      loc: `${baseUrl}/`,
      lastmod: nowIso,
      changefreq: "weekly",
      priority: "1.0",
      images: [
        {
          loc: `${baseUrl}/uploads/video-reel-banner.webp`,
          title: "Muhammad Nur Rifqi Baharis (RIZZ) - IT Systems & Web Portfolio",
        },
        {
          loc: `${baseUrl}/uploads/exp-profile-portrait.webp`,
          title: "Muhammad Nur Rifqi Baharis",
        },
      ],
    },
    {
      loc: `${baseUrl}/blog`,
      lastmod: nowIso,
      changefreq: "weekly",
      priority: "0.9",
    },
    ...BLOG_POSTS.map((post) => ({
      loc: `${baseUrl}/blog/${post.slug}`,
      lastmod: new Date(post.publishedAt).toISOString(),
      changefreq: "monthly" as const,
      priority: "0.85",
      images: [
        {
          loc: `${baseUrl}${post.coverImage}`,
          title: post.title,
        },
      ],
    })),
  ];

  const urlNodes = entries
    .map((entry) => {
      const imageNodes = (entry.images || [])
        .map(
          (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
    </image:image>`
        )
        .join("\n");

      return `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${imageNodes ? `\n${imageNodes}` : ""}
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes}
</urlset>
`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "noindex, follow",
    },
  });
}
