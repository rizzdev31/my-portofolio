import React from "react";
import { PortfolioData } from "@/types/portfolio";
import { BLOG_POSTS } from "@/data/blogPosts";

interface JsonLdProps {
  data: PortfolioData;
}

export function JsonLd({ data }: JsonLdProps) {
  const siteUrl = data.seo?.canonicalUrl || "https://rizzportfolio.com";
  const ogImgUrl = data.seo?.ogImage?.startsWith("http")
    ? data.seo.ogImage
    : `${siteUrl}${data.seo?.ogImage || "/logos/logo-rizz.png"}`;

  const sameAsLinks = [
    data.profile.linkedin,
    data.profile.instagram,
    "https://www.tiktok.com/@qiiaw31",
  ].filter(Boolean) as string[];

  // 1. Person Schema (Muhammad Nur Rifqi Baharis)
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: data.profile.name,
    alternateName: [data.profile.brandName, "Baharis", "RIZZ", "RIZZ DEV"],
    jobTitle: data.profile.role,
    description: data.profile.shortBio || data.profile.bio,
    url: siteUrl,
    image: ogImgUrl,
    email: `mailto:${data.profile.email}`,
    telephone: data.profile.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: data.profile.address,
      addressLocality: "Pasuruan",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Universitas Muhammadiyah Sidoarjo (UMSIDA)",
      alternateName: "UMSIDA",
    },
    knowsAbout: [
      "IT Infrastructure Management",
      "Computer Lab Administration",
      "Full Stack Web Development",
      "Next.js & React Framework",
      "Motion Graphics & Video Editing",
      "Remotion 4.0 Programmatic Video",
      "Brand Identity & Visual Strategy",
      "Network Troubleshooting & Maintenance",
      "Tailwind CSS & Modern Web UI/UX",
    ],
    sameAs: sameAsLinks,
  };

  // 2. WebSite Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: data.seo?.siteName || "RIZZ Portfolio Studio",
    url: siteUrl,
    description: data.seo?.metaDescription || data.profile.tagline,
    publisher: {
      "@id": `${siteUrl}/#person`,
    },
    inLanguage: "id-ID",
  };

  // 3. ProfessionalService Schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#service`,
    name: `${data.profile.name} — IT Systems & Creative Digital Solutions`,
    description: data.profile.tagline,
    url: siteUrl,
    telephone: data.profile.phone,
    priceRange: "$$",
    provider: {
      "@id": `${siteUrl}/#person`,
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services Offered",
      itemListElement: data.services.map((serv, idx) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: serv.title,
          description: serv.shortDesc,
        },
        position: idx + 1,
      })),
    },
  };

  // 4. ItemList Schema for Featured Portfolio Projects
  const projectsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Featured Projects by ${data.profile.name}`,
    itemListElement: data.projects.slice(0, 8).map((proj, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "CreativeWork",
        name: proj.title,
        description: proj.description,
        creator: {
          "@id": `${siteUrl}/#person`,
        },
        dateCreated: proj.year,
        keywords: proj.tags.join(", "),
        ...(proj.demoUrl && proj.demoUrl !== "#" ? { url: proj.demoUrl } : {}),
      },
    })),
  };

  // 5. Blog Schema for Published Articles
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteUrl}/blog#blog`,
    name: `${data.seo?.siteName || "RIZZ Portfolio Studio"} - Insights & Articles`,
    url: `${siteUrl}/blog`,
    author: {
      "@id": `${siteUrl}/#person`,
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `${siteUrl}/blog/${post.slug}`,
      image: `${siteUrl}${post.coverImage}`,
      datePublished: post.publishedAt,
      keywords: post.tags.join(", "),
      author: {
        "@id": `${siteUrl}/#person`,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
    </>
  );
}
