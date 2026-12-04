import mysql, { Pool } from "mysql2/promise";
import fs from "fs";
import path from "path";
import {
  PortfolioData,
  ContactMessage,
  ProjectItem,
  ServiceItem,
  ExperienceItem,
  ProfileData,
  MetricItem,
  RemotionBannerConfig,
  SeoConfig,
} from "@/types/portfolio";
import { initialPortfolioData } from "@/data/initialData";

let pool: Pool | null = null;
let schemaEnsured = false;

async function ensureExtendedColumns(p: Pool) {
  if (schemaEnsured) return;
  try {
    const [projCols] = await p.query("SHOW COLUMNS FROM portfolio_projects");
    const projFieldNames = new Set((projCols as any[]).map((c) => c.Field));
    if (!projFieldNames.has("video_url")) {
      await p.query("ALTER TABLE portfolio_projects ADD COLUMN video_url TEXT NULL AFTER image");
    }
    if (!projFieldNames.has("embed_url")) {
      await p.query("ALTER TABLE portfolio_projects ADD COLUMN embed_url TEXT NULL AFTER video_url");
    }

    const [expCols] = await p.query("SHOW COLUMNS FROM portfolio_experiences");
    const expFieldNames = new Set((expCols as any[]).map((c) => c.Field));
    if (!expFieldNames.has("image")) {
      await p.query("ALTER TABLE portfolio_experiences ADD COLUMN image VARCHAR(500) NULL AFTER type");
    }
    schemaEnsured = true;
  } catch (err) {
    console.warn("Could not ensure extended DB columns:", err);
  }
}

export function getDbPool(): Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST || "127.0.0.1",
      port: Number(process.env.MYSQL_PORT) || 3306,
      user: process.env.MYSQL_USER || "root",
      password: process.env.MYSQL_PASSWORD || "",
      database: process.env.MYSQL_DATABASE || "portofolio_rizz",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 4000,
    });
  }
  return pool;
}

export async function isDatabaseAvailable(): Promise<boolean> {
  try {
    const p = getDbPool();
    const [rows] = await p.query("SELECT 1 as connected");
    return Array.isArray(rows) && rows.length > 0;
  } catch (error) {
    return false;
  }
}

function parseJsonField<T>(field: any, fallback: T): T {
  if (!field) return fallback;
  if (typeof field === "object") return field as T;
  try {
    return JSON.parse(field) as T;
  } catch {
    return fallback;
  }
}

export async function getPortfolioDataFromDb(): Promise<PortfolioData | null> {
  try {
    const p = getDbPool();
    await ensureExtendedColumns(p);

    // 1. Projects
    const [projectsRows] = await p.query(
      "SELECT * FROM portfolio_projects ORDER BY sort_order ASC, created_at DESC"
    );
    const projects: ProjectItem[] = (projectsRows as any[]).map((r) => ({
      id: r.id,
      title: r.title,
      category: r.category,
      client: r.client || "",
      year: r.year || "",
      description: r.description || "",
      image: r.image || "/img/project/1.png",
      videoUrl: r.video_url || undefined,
      embedUrl: r.embed_url || undefined,
      demoUrl: r.demo_url || undefined,
      githubUrl: r.github_url || undefined,
      featured: Boolean(r.featured),
      tags: parseJsonField<string[]>(r.tags, []),
    }));

    // 2. Services
    const [servicesRows] = await p.query(
      "SELECT * FROM portfolio_services ORDER BY sort_order ASC, created_at ASC"
    );
    const services: ServiceItem[] = (servicesRows as any[]).map((r) => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      shortDesc: r.short_desc || "",
      description: r.description || "",
      iconName: r.icon_name || "Server",
      deliverables: parseJsonField<string[]>(r.deliverables, []),
    }));

    // 3. Experiences
    const [expRows] = await p.query(
      "SELECT * FROM portfolio_experiences ORDER BY sort_order ASC, created_at ASC"
    );
    const experiences: ExperienceItem[] = (expRows as any[]).map((r) => ({
      id: r.id,
      role: r.role,
      company: r.company,
      period: r.period || "",
      location: r.location || "",
      type: r.type || "work",
      image: r.image || undefined,
      description: parseJsonField<string[]>(r.description, []),
    }));

    // 4. Profile
    const [profileRows] = await p.query("SELECT * FROM portfolio_profile WHERE id = 1 LIMIT 1");
    const profRow = (profileRows as any[])[0] || {};
    const profile: ProfileData = {
      name: profRow.name || initialPortfolioData.profile.name,
      brandName: profRow.brand_name || "RIZZ",
      role: profRow.role || initialPortfolioData.profile.role,
      subRole: profRow.sub_role || "",
      tagline: profRow.tagline || "",
      shortBio: profRow.short_bio || "",
      bio: profRow.bio || "",
      email: profRow.email || "",
      phone: profRow.phone || "",
      address: profRow.address || "",
      linkedin: profRow.linkedin || "",
      github: profRow.github || "",
      instagram: profRow.instagram || "",
      resumeUrl: profRow.resume_url || "/CV Terbaru 1.pdf",
    };

    // 5. Metrics
    const [metricsRows] = await p.query(
      "SELECT * FROM portfolio_metrics ORDER BY sort_order ASC"
    );
    const metrics: MetricItem[] = (metricsRows as any[]).map((r) => ({
      id: r.id,
      label: r.label,
      value: r.value,
      prefix: r.prefix || undefined,
      suffix: r.suffix || undefined,
      description: r.description || "",
    }));

    // 6. Remotion Banner
    const [bannerRows] = await p.query("SELECT * FROM portfolio_banner WHERE id = 1 LIMIT 1");
    const bRow = (bannerRows as any[])[0] || {};
    const bannerConfig: RemotionBannerConfig = {
      headlineText: bRow.headline_text || "MUHAMMAD NUR RIFQI BAHARIS",
      subText: bRow.sub_text || "Rekayasa Arsitektur Full Stack & Infrastruktur Jaringan Enterprise",
      tickerItems: parseJsonField<string[]>(bRow.ticker_items, [
        "MUHAMMAD NUR RIFQI BAHARIS",
        "FULL STACK WEB ARCHITECTURE",
        "ENTERPRISE NETWORK INFRASTRUCTURE",
      ]),
      accentColor: bRow.accent_color || "#ff6a16",
      videoSpeed: bRow.video_speed || 1.0,
      showParticles: Boolean(bRow.show_particles ?? 1),
    };

    // 7. SEO
    const [seoRows] = await p.query("SELECT * FROM portfolio_seo WHERE id = 1 LIMIT 1");
    const sRow = (seoRows as any[])[0] || {};
    const seo: SeoConfig = {
      metaTitle: sRow.meta_title || `${profile.name} (${profile.brandName})`,
      metaDescription: sRow.meta_description || profile.shortBio,
      keywords: parseJsonField<string[]>(sRow.keywords, [
        "Muhammad Nur Rifqi Baharis",
        "RIZZ",
        "IT System Specialist",
      ]),
      canonicalUrl: sRow.canonical_url || "https://rizzportfolio.com",
      ogImage: sRow.og_image || "/logos/logo-rizz.png",
      author: sRow.author || profile.name,
      siteName: sRow.site_name || "RIZZ Portfolio Studio",
      twitterHandle: sRow.twitter_handle || "@rifqi_rizz",
      googleSiteVerification: sRow.google_site_verification || "",
    };

    return {
      profile,
      metrics: metrics.length > 0 ? metrics : initialPortfolioData.metrics,
      services,
      projects,
      experiences,
      skillCategories: initialPortfolioData.skillCategories,
      bannerConfig,
      seo,
    };
  } catch (error) {
    console.error("Error fetching portfolio from MySQL:", error);
    return null;
  }
}

export async function savePortfolioDataToDb(data: PortfolioData): Promise<boolean> {
  try {
    const p = getDbPool();

    // 1. Save Profile
    if (data.profile) {
      const prof = data.profile;
      await p.query(
        `INSERT INTO portfolio_profile (id, name, brand_name, role, sub_role, tagline, short_bio, bio, email, phone, address, linkedin, github, instagram, resume_url)
         VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           name=VALUES(name), brand_name=VALUES(brand_name), role=VALUES(role),
           sub_role=VALUES(sub_role), tagline=VALUES(tagline), short_bio=VALUES(short_bio),
           bio=VALUES(bio), email=VALUES(email), phone=VALUES(phone), address=VALUES(address),
           linkedin=VALUES(linkedin), github=VALUES(github), instagram=VALUES(instagram), resume_url=VALUES(resume_url)`,
        [
          prof.name,
          prof.brandName,
          prof.role,
          prof.subRole,
          prof.tagline,
          prof.shortBio,
          prof.bio,
          prof.email,
          prof.phone,
          prof.address,
          prof.linkedin,
          prof.github,
          prof.instagram,
          prof.resumeUrl,
        ]
      );
    }

    // 2. Save Banner
    if (data.bannerConfig) {
      const b = data.bannerConfig;
      await p.query(
        `INSERT INTO portfolio_banner (id, headline_text, sub_text, ticker_items, accent_color, video_speed, show_particles)
         VALUES (1, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           headline_text=VALUES(headline_text), sub_text=VALUES(sub_text),
           ticker_items=VALUES(ticker_items), accent_color=VALUES(accent_color),
           video_speed=VALUES(video_speed), show_particles=VALUES(show_particles)`,
        [
          b.headlineText,
          b.subText,
          JSON.stringify(b.tickerItems || []),
          b.accentColor,
          b.videoSpeed,
          b.showParticles ? 1 : 0,
        ]
      );
    }

    // 3. Save SEO
    if (data.seo) {
      const s = data.seo;
      await p.query(
        `INSERT INTO portfolio_seo (id, meta_title, meta_description, keywords, canonical_url, og_image, author, site_name, twitter_handle, google_site_verification)
         VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           meta_title=VALUES(meta_title), meta_description=VALUES(meta_description),
           keywords=VALUES(keywords), canonical_url=VALUES(canonical_url),
           og_image=VALUES(og_image), author=VALUES(author), site_name=VALUES(site_name),
           twitter_handle=VALUES(twitter_handle), google_site_verification=VALUES(google_site_verification)`,
        [
          s.metaTitle,
          s.metaDescription,
          JSON.stringify(s.keywords || []),
          s.canonicalUrl,
          s.ogImage,
          s.author,
          s.siteName,
          s.twitterHandle,
          s.googleSiteVerification,
        ]
      );
    }

    // 4. Save Projects (Atomic replace/sync)
    await ensureExtendedColumns(p);
    if (Array.isArray(data.projects)) {
      await p.query("DELETE FROM portfolio_projects");
      for (let i = 0; i < data.projects.length; i++) {
        const proj = data.projects[i];
        await p.query(
          `INSERT INTO portfolio_projects (id, title, category, client, year, description, image, video_url, embed_url, demo_url, github_url, featured, tags, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            proj.id,
            proj.title,
            proj.category,
            proj.client || "",
            proj.year || "",
            proj.description || "",
            proj.image || "/img/project/1.png",
            proj.videoUrl || null,
            proj.embedUrl || null,
            proj.demoUrl || "",
            proj.githubUrl || "",
            proj.featured ? 1 : 0,
            JSON.stringify(proj.tags || []),
            i,
          ]
        );
      }
    }

    // 5. Save Services
    if (Array.isArray(data.services)) {
      await p.query("DELETE FROM portfolio_services");
      for (let i = 0; i < data.services.length; i++) {
        const serv = data.services[i];
        await p.query(
          `INSERT INTO portfolio_services (id, slug, title, short_desc, description, icon_name, deliverables, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            serv.id,
            serv.slug,
            serv.title,
            serv.shortDesc || "",
            serv.description || "",
            serv.iconName || "Server",
            JSON.stringify(serv.deliverables || []),
            i,
          ]
        );
      }
    }

    // 6. Save Experiences
    if (Array.isArray(data.experiences)) {
      await p.query("DELETE FROM portfolio_experiences");
      for (let i = 0; i < data.experiences.length; i++) {
        const exp = data.experiences[i];
        await p.query(
          `INSERT INTO portfolio_experiences (id, role, company, period, location, type, image, description, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            exp.id,
            exp.role,
            exp.company,
            exp.period || "",
            exp.location || "",
            exp.type || "work",
            exp.image || null,
            JSON.stringify(exp.description || []),
            i,
          ]
        );
      }
    }

    // 7. Save Metrics
    if (Array.isArray(data.metrics)) {
      await p.query("DELETE FROM portfolio_metrics");
      for (let i = 0; i < data.metrics.length; i++) {
        const m = data.metrics[i];
        await p.query(
          `INSERT INTO portfolio_metrics (id, label, value, prefix, suffix, description, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [m.id, m.label, m.value, m.prefix || "", m.suffix || "", m.description || "", i]
        );
      }
    }

    return true;
  } catch (error) {
    console.error("Error saving portfolio data to MySQL:", error);
    return false;
  }
}

export async function getMessagesFromDb(): Promise<ContactMessage[]> {
  try {
    const p = getDbPool();
    const [rows] = await p.query(
      "SELECT * FROM portfolio_messages ORDER BY created_at DESC"
    );
    return (rows as any[]).map((r) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      subject: r.subject || "",
      message: r.message,
      read: Boolean(r.is_read),
      createdAt: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
    }));
  } catch (error) {
    console.error("Error fetching messages from MySQL:", error);
    return [];
  }
}

export async function saveMessageToDb(
  msg: Omit<ContactMessage, "id" | "createdAt" | "read">
): Promise<ContactMessage> {
  const newMsg: ContactMessage = {
    ...msg,
    id: "msg-" + Date.now(),
    createdAt: new Date().toISOString(),
    read: false,
  };

  try {
    const p = getDbPool();
    await p.query(
      `INSERT INTO portfolio_messages (id, name, email, subject, message, is_read, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [newMsg.id, newMsg.name, newMsg.email, newMsg.subject, newMsg.message, 0, new Date()]
    );
  } catch (error) {
    console.error("Error inserting message to MySQL:", error);
  }

  return newMsg;
}

export async function markMessageReadInDb(id: string): Promise<boolean> {
  try {
    const p = getDbPool();
    await p.query("UPDATE portfolio_messages SET is_read = 1 WHERE id = ?", [id]);
    return true;
  } catch (error) {
    console.error("Error marking message as read in MySQL:", error);
    return false;
  }
}
