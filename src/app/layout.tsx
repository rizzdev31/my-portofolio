import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { getPortfolioData } from "@/lib/storage";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPortfolioData();
  const siteUrl = data.seo?.canonicalUrl || "https://rizzportfolio.com";
  const title =
    data.seo?.metaTitle ||
    `${data.profile.name} (${data.profile.brandName}) — ${data.profile.role}`;
  const description =
    data.seo?.metaDescription || data.profile.shortBio || data.profile.bio;
  const keywords =
    data.seo?.keywords && data.seo.keywords.length > 0
      ? data.seo.keywords
      : [
          "Muhammad Nur Rifqi Baharis",
          "RIZZ",
          "IT System Specialist",
          "Full Stack Developer Pasuruan",
          "Web Developer Sidoarjo",
          "Mahasiswa S1 Informatika UMSIDA",
          "Brand Identity & Motion Designer",
        ];
  const ogImg = data.seo?.ogImage || "/logos/logo-rizz.png";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${data.seo?.siteName || "RIZZ Portfolio Studio"}`,
    },
    description,
    keywords,
    authors: [{ name: data.profile.name, url: siteUrl }],
    creator: data.profile.name,
    publisher: data.seo?.siteName || "RIZZ Studio",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title,
      description,
      url: siteUrl,
      siteName: data.seo?.siteName || "RIZZ Portfolio Studio",
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: `${data.profile.name} - Portfolio & System Showcase`,
        },
      ],
      locale: "id_ID",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImg],
      creator: data.seo?.twitterHandle || "@rifqi_rizz",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: "/logos/logo-rizz.png",
      shortcut: "/logos/logo-rizz.png",
      apple: "/logos/logo-rizz.png",
    },
    manifest: "/manifest.webmanifest",
    verification: {
      google: data.seo?.googleSiteVerification || undefined,
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const data = getPortfolioData();

  return (
    <html lang="id">
      <head>
        <link rel="stylesheet" href="/css/metech-icon.css" />
        <link rel="stylesheet" href="/css/lib/bs/css/bootstrap.css" />
        <link rel="stylesheet" href="/css/fonts/font-awesome.css" />
        <link rel="stylesheet" href="/css/lib/magnific-popup.css" />
        <link rel="stylesheet" href="/css/lib/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/css/main.css" />

        {/* Regional & Search Engine Geo Tagging */}
        <meta name="geo.region" content="ID-JI" />
        <meta name="geo.placename" content="Pasuruan, Jawa Timur, Indonesia" />
        <meta name="theme-color" content="#070709" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        {/* JSON-LD Schema.org Structured Data for Google Rich Snippets */}
        <JsonLd data={data} />
      </head>
      <body className="dark-bg">
        {children}

        {/* Core Libraries */}
        <Script src="/js/lib/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/js/lib/bootstrap.bundle.min.js" strategy="beforeInteractive" />
        <Script src="/js/lib/waypoints.min.js" strategy="beforeInteractive" />
        <Script src="/js/lib/jquery.counterup.min.js" strategy="beforeInteractive" />
        <Script src="/js/lib/swiper-bundle.min.js" strategy="beforeInteractive" />
        <Script src="/js/lib/imagesloaded.js" strategy="beforeInteractive" />
        <Script src="/js/lib/jquery.magnific-popup.min.js" strategy="beforeInteractive" />
        <Script src="/js/lib/isotope.js" strategy="beforeInteractive" />
        <Script src="/js/lib/jquery.lettering.min.js" strategy="beforeInteractive" />
        <Script src="/js/lib/circletype.min.js" strategy="beforeInteractive" />
        <Script src="/js/lib/marquee.min.js" strategy="beforeInteractive" />

        {/* GSAP & Animation Plugins */}
        <Script src="/js/gsap/gsap.min.js" strategy="beforeInteractive" />
        <Script src="/js/gsap/SplitText.min.js" strategy="beforeInteractive" />
        <Script src="/js/gsap/ScrollTrigger.min.js" strategy="beforeInteractive" />
        <Script src="/js/gsap/ScrollSmoother.min.js" strategy="beforeInteractive" />

        {/* Template Main & Animation Init */}
        <Script src="/js/animation.js" strategy="lazyOnload" />
        <Script src="/js/main.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
