import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blogPosts";
import { getPortfolioData } from "@/lib/storage";

export async function generateMetadata(): Promise<Metadata> {
  const data = getPortfolioData();
  const siteUrl = data.seo?.canonicalUrl || "https://rizzportfolio.com";
  const title = "Blog & Insights Teknologi | Laravel, Rust, Security, Flutter & Kolaborasi";
  const description =
    "Kumpulan artikel teknologi, studi kasus keamanan PHP, integrasi Laravel dan Rust, program Collab Project mahasiswa, serta bundle belajar Python, Laravel, dan Flutter oleh Muhammad Nur Rifqi Baharis (RIZZ).";

  return {
    title,
    description,
    keywords: [
      "Blog RIZZ Studio",
      "Artikel Laravel PHP",
      "Keamanan Web PHP",
      "Collab Project Mahasiswa",
      "Belajar Python Laravel Flutter",
      "Muhammad Nur Rifqi Baharis",
    ],
    alternates: {
      canonical: "/blog",
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/blog`,
      type: "website",
      locale: "id_ID",
      images: [
        {
          url: BLOG_POSTS[0].coverImage,
          width: 960,
          height: 1200,
          alt: BLOG_POSTS[0].coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [BLOG_POSTS[0].coverImage],
    },
  };
}

export default function BlogIndexPage() {
  const data = getPortfolioData();
  const siteUrl = data.seo?.canonicalUrl || "https://rizzportfolio.com";

  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "RIZZ Studio Tech Insights & Articles",
    description:
      "Artikel seputar Laravel, Rust, keamanan sistem PHP, pengembangan web modern, dan kolaborasi proyek IT.",
    url: `${siteUrl}/blog`,
    author: {
      "@type": "Person",
      name: data.profile.name,
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      url: `${siteUrl}/blog/${post.slug}`,
      image: `${siteUrl}${post.coverImage}`,
      author: {
        "@type": "Person",
        name: post.author,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
      />

      <header className="border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md sticky top-0 z-30">
        <div className="container py-4 d-flex align-items-center justify-content-between gap-3">
          <Link href="/" className="text-decoration-none d-inline-flex align-items-center gap-2">
            <img
              src="/logos/logo-rizz-white.png"
              alt="RIZZ Studio"
              style={{ height: "34px", width: "auto", objectFit: "contain", mixBlendMode: "screen" }}
            />
          </Link>

          <nav aria-label="Navigasi Blog" className="d-flex align-items-center gap-3">
            <Link
              href="/#blog"
              className="text-sm text-white/75 hover:text-white text-decoration-none transition-colors"
            >
              Beranda
            </Link>
            <a
              href="https://wa.me/6287837214927?text=Halo%20Rifqi%2C%20saya%20ingin%20berkolaborasi"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full bg-[#ff6a16] text-[#111114] text-xs font-bold text-decoration-none"
            >
              Kolaborasi
            </a>
          </nav>
        </div>
      </header>

      <main className="container py-16">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/60 flex items-center gap-2">
          <Link href="/" className="text-white/70 hover:text-white text-decoration-none">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#ff6a16] font-semibold">Blog &amp; Insights</span>
        </nav>

        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/80 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#ff6a16]" />
            Our Latest Insights
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Artikel Teknologi, Keamanan Web &amp; Kolaborasi Project
          </h1>
          <p className="text-white/75 text-base leading-relaxed mb-0">
            Catatan engineering, bedah isu keamanan aplikasi PHP/Laravel, serta peluang kolaborasi proyek nyata untuk mahasiswa dan developer Indonesia.
          </p>
        </div>

        <div className="row g-4">
          {BLOG_POSTS.map((post) => (
            <div key={post.slug} className="col-12 col-md-6">
              <article className="h-full rounded-[24px] overflow-hidden bg-[#141418] border border-white/10 hover:border-[#ff6a16]/50 transition-all duration-300 flex flex-col sm:flex-row group shadow-xl">
                <Link
                  href={`/blog/${post.slug}`}
                  className="sm:w-[220px] md:w-[235px] flex-shrink-0 aspect-[4/5] overflow-hidden bg-[#0c0c0f] block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-white/60 mb-3">
                      <span className="px-2.5 py-1 rounded-full bg-[#ff6a16]/15 border border-[#ff6a16]/35 text-[#ff6a16] font-semibold">
                        {post.category}
                      </span>
                      <span>{post.readingTime}</span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-white leading-snug mb-2">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-white hover:text-[#ff6a16] text-decoration-none transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <time dateTime={post.publishedAt} className="text-[11px] text-white/55">
                      {post.publishedLabel}
                    </time>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-semibold text-[#ff6a16] hover:text-white text-decoration-none inline-flex items-center gap-1 transition-colors"
                    >
                      Baca Selengkapnya <i className="fa-regular fa-arrow-right ms-1"></i>
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
