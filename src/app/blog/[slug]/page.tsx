import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blogPosts";
import { getPortfolioData } from "@/lib/storage";

interface BlogPostPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    return {
      title: "Artikel Tidak Ditemukan",
    };
  }

  const data = getPortfolioData();
  const siteUrl = data.seo?.canonicalUrl || "https://rizzportfolio.com";
  const url = `${siteUrl}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    authors: [{ name: post.author, url: siteUrl }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      tags: post.tags,
      locale: "id_ID",
      siteName: data.seo?.siteName || "RIZZ Portfolio Studio",
      images: [
        {
          url: post.coverImage,
          width: 960,
          height: 1200,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default function BlogArticlePage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  const data = getPortfolioData();
  const siteUrl = data.seo?.canonicalUrl || "https://rizzportfolio.com";
  const articleUrl = `${siteUrl}/blog/${post.slug}`;
  const coverAbsoluteUrl = `${siteUrl}${post.coverImage}`;
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    headline: post.title,
    alternativeHeadline: post.subtitle,
    description: post.excerpt,
    image: coverAbsoluteUrl,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    keywords: post.tags.join(", "),
    articleSection: post.category,
    inLanguage: "id-ID",
    author: {
      "@type": "Person",
      name: post.author,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: data.seo?.siteName || "RIZZ Portfolio Studio",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logos/logo-rizz.png`,
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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

          <nav aria-label="Navigasi Artikel" className="d-flex align-items-center gap-4">
            <Link
              href="/blog"
              className="text-sm text-white/75 hover:text-white text-decoration-none transition-colors"
            >
              Semua Artikel
            </Link>
            <Link
              href="/"
              className="text-sm text-white/75 hover:text-white text-decoration-none transition-colors"
            >
              Portofolio
            </Link>
          </nav>
        </div>
      </header>

      <main className="container py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/60 flex flex-wrap items-center gap-2">
          <Link href="/" className="text-white/70 hover:text-white text-decoration-none">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="text-white/70 hover:text-white text-decoration-none">
            Blog
          </Link>
          <span>/</span>
          <span className="text-[#ff6a16] font-semibold line-clamp-1">{post.title}</span>
        </nav>

        <article className="max-w-5xl mx-auto">
          <div className="row g-5 align-items-center mb-12">
            <div className="col-lg-5">
              <div className="aspect-[4/5] w-full max-w-[400px] mx-auto rounded-[24px] overflow-hidden border border-white/15 bg-[#121216] shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="col-lg-7">
              <div className="flex flex-wrap items-center gap-2 mb-4 text-xs">
                <span className="px-3 py-1 rounded-full bg-[#ff6a16] text-[#111114] font-bold">
                  {post.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80">
                  {post.readingTime}
                </span>
                <time
                  dateTime={post.publishedAt}
                  className="text-white/60 ms-1"
                >
                  {post.publishedLabel}
                </time>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-bold text-white leading-tight mb-4">
                {post.title}
              </h1>

              <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-6">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-3 pb-6 border-b border-white/10">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 bg-[#141418] flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/uploads/exp-profile-portrait.webp"
                    alt={post.author}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-white mb-0">{post.author}</p>
                  <p className="text-xs text-white/60 mb-0">{post.authorRole}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 text-xs text-white/75"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="max-w-3xl mx-auto space-y-10">
            {post.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-white/80 text-base leading-relaxed mb-0"
                    style={{ lineHeight: 1.85 }}
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 ps-4 mb-0 text-white/80">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-sm sm:text-base leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <div className="rounded-2xl bg-[#141418] border-l-4 border-[#ff6a16] border-y border-r border-white/10 p-5">
                    <p className="text-sm sm:text-base text-white/90 font-medium leading-relaxed mb-0">
                      {section.callout}
                    </p>
                  </div>
                )}
              </section>
            ))}

            {/* CTA Box */}
            <div className="rounded-[24px] bg-[#141418] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#ff6a16] font-bold mb-1">
                  DM For Collaboration • RIZZ-Std
                </p>
                <h3 className="text-xl font-bold text-white mb-1">
                  Tertarik diskusi atau kolaborasi proyek?
                </h3>
                <p className="text-sm text-white/70 mb-0">
                  Hubungi via WhatsApp atau email ke rizzwork31@gmail.com / lensahati98@gmail.com.
                </p>
              </div>
              {post.ctaHref && (
                <a
                  href={post.ctaHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-1 no-underline flex-shrink-0"
                >
                  {post.ctaLabel || "Hubungi Kami"}{" "}
                  <i className="fa-regular fa-arrow-up-right ms-1"></i>
                </a>
              )}
            </div>
          </div>
        </article>

        {/* Other Articles */}
        <section className="mt-16 pt-12 border-t border-white/10 max-w-5xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-0">
              Artikel Lainnya
            </h2>
            <Link
              href="/blog"
              className="text-xs sm:text-sm font-semibold text-[#ff6a16] hover:text-white text-decoration-none"
            >
              Lihat Semua →
            </Link>
          </div>
          <div className="row g-4">
            {otherPosts.map((item) => (
              <div key={item.slug} className="col-12 col-md-4">
                <Link
                  href={`/blog/${item.slug}`}
                  className="h-full rounded-[20px] overflow-hidden bg-[#141418] border border-white/10 hover:border-[#ff6a16]/50 transition-all flex flex-col text-decoration-none group"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#0c0c0f]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.coverImage}
                      alt={item.coverAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-[#ff6a16] mb-1">
                        {item.category}
                      </p>
                      <h3 className="text-sm sm:text-base font-bold text-white leading-snug mb-2">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-xs text-white/65">
                      {item.readingTime} • Baca →
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
