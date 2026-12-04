const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

const DB_CONFIG = {
  host: process.env.MYSQL_HOST || "127.0.0.1",
  port: Number(process.env.MYSQL_PORT) || 3306,
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
};

const DB_NAME = process.env.MYSQL_DATABASE || "portofolio_rizz";

async function main() {
  console.log("==========================================");
  console.log("   RIZZ PORTFOLIO - MYSQL XAMPP SETUP     ");
  console.log("==========================================");

  let connection;
  try {
    console.log(`[1/4] Menghubungkan ke MySQL Server (${DB_CONFIG.host}:${DB_CONFIG.port})...`);
    connection = await mysql.createConnection(DB_CONFIG);
    console.log("✓ Berhasil terhubung ke MySQL XAMPP!");

    console.log(`[2/4] Membuat database '${DB_NAME}' jika belum ada...`);
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
    await connection.query(`USE \`${DB_NAME}\`;`);
    console.log(`✓ Database '${DB_NAME}' siap digunakan!`);

    console.log("[3/4] Membuat tabel-tabel terstruktur...");

    // 1. Projects Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS portfolio_projects (
        id VARCHAR(100) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        client VARCHAR(150),
        year VARCHAR(20),
        description TEXT,
        image VARCHAR(255),
        demo_url VARCHAR(255),
        github_url VARCHAR(255),
        featured TINYINT(1) DEFAULT 1,
        tags TEXT,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 2. Services Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS portfolio_services (
        id VARCHAR(100) PRIMARY KEY,
        slug VARCHAR(150) UNIQUE,
        title VARCHAR(255) NOT NULL,
        short_desc TEXT,
        description TEXT,
        icon_name VARCHAR(50),
        deliverables TEXT,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 3. Experiences Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS portfolio_experiences (
        id VARCHAR(100) PRIMARY KEY,
        role VARCHAR(255) NOT NULL,
        company VARCHAR(255) NOT NULL,
        period VARCHAR(100),
        location VARCHAR(150),
        type VARCHAR(50) DEFAULT 'work',
        description TEXT,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 4. Profile Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS portfolio_profile (
        id INT PRIMARY KEY DEFAULT 1,
        name VARCHAR(255),
        brand_name VARCHAR(100),
        role VARCHAR(255),
        sub_role VARCHAR(255),
        tagline TEXT,
        short_bio TEXT,
        bio TEXT,
        email VARCHAR(150),
        phone VARCHAR(50),
        address TEXT,
        linkedin VARCHAR(255),
        github VARCHAR(255),
        instagram VARCHAR(255),
        resume_url VARCHAR(255),
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 5. Metrics Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS portfolio_metrics (
        id VARCHAR(100) PRIMARY KEY,
        label VARCHAR(150),
        value VARCHAR(50),
        prefix VARCHAR(20),
        suffix VARCHAR(20),
        description TEXT,
        sort_order INT DEFAULT 0
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 6. Remotion Banner Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS portfolio_banner (
        id INT PRIMARY KEY DEFAULT 1,
        headline_text VARCHAR(255),
        sub_text TEXT,
        ticker_items TEXT,
        accent_color VARCHAR(20),
        video_speed FLOAT DEFAULT 1.0,
        show_particles TINYINT(1) DEFAULT 1,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 7. SEO Config Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS portfolio_seo (
        id INT PRIMARY KEY DEFAULT 1,
        meta_title VARCHAR(255),
        meta_description TEXT,
        keywords TEXT,
        canonical_url VARCHAR(255),
        og_image VARCHAR(255),
        author VARCHAR(150),
        site_name VARCHAR(150),
        twitter_handle VARCHAR(100),
        google_site_verification VARCHAR(255),
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 8. Contact Messages Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS portfolio_messages (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        email VARCHAR(150) NOT NULL,
        subject VARCHAR(255),
        message TEXT NOT NULL,
        is_read TINYINT(1) DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    console.log("✓ 8 Tabel SQL berhasil dibuat!");

    console.log("[4/4] Memeriksa data awal dan migrasi dari JSON...");
    const jsonPath = path.join(process.cwd(), "data", "portfolio.json");
    if (fs.existsSync(jsonPath)) {
      const rawData = fs.readFileSync(jsonPath, "utf-8");
      const data = JSON.parse(rawData);

      // 1. Projects
      const [projRows] = await connection.query("SELECT COUNT(*) as cnt FROM portfolio_projects");
      if (projRows[0].cnt === 0 && data.projects && data.projects.length > 0) {
        console.log(` -> Memigrasi ${data.projects.length} Proyek ke MySQL...`);
        for (let i = 0; i < data.projects.length; i++) {
          const p = data.projects[i];
          await connection.query(
            `INSERT INTO portfolio_projects (id, title, category, client, year, description, image, demo_url, github_url, featured, tags, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE title=VALUES(title), description=VALUES(description), image=VALUES(image)`,
            [
              p.id,
              p.title,
              p.category || "Full Stack Web & IT",
              p.client || "",
              p.year || "2026",
              p.description || "",
              p.image || "/img/project/1.png",
              p.demoUrl || "",
              p.githubUrl || "",
              p.featured ? 1 : 0,
              JSON.stringify(p.tags || []),
              i,
            ]
          );
        }
      }

      // 2. Services
      const [srvRows] = await connection.query("SELECT COUNT(*) as cnt FROM portfolio_services");
      if (srvRows[0].cnt === 0 && data.services && data.services.length > 0) {
        console.log(` -> Memigrasi ${data.services.length} Layanan ke MySQL...`);
        for (let i = 0; i < data.services.length; i++) {
          const s = data.services[i];
          await connection.query(
            `INSERT INTO portfolio_services (id, slug, title, short_desc, description, icon_name, deliverables, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE title=VALUES(title), short_desc=VALUES(short_desc)`,
            [
              s.id,
              s.slug || s.id,
              s.title,
              s.shortDesc || "",
              s.description || "",
              s.iconName || "Server",
              JSON.stringify(s.deliverables || []),
              i,
            ]
          );
        }
      }

      // 3. Experiences
      const [expRows] = await connection.query("SELECT COUNT(*) as cnt FROM portfolio_experiences");
      if (expRows[0].cnt === 0 && data.experiences && data.experiences.length > 0) {
        console.log(` -> Memigrasi ${data.experiences.length} Riwayat Pengalaman ke MySQL...`);
        for (let i = 0; i < data.experiences.length; i++) {
          const e = data.experiences[i];
          await connection.query(
            `INSERT INTO portfolio_experiences (id, role, company, period, location, type, description, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE role=VALUES(role), company=VALUES(company)`,
            [
              e.id,
              e.role,
              e.company,
              e.period || "",
              e.location || "",
              e.type || "work",
              JSON.stringify(e.description || []),
              i,
            ]
          );
        }
      }

      // 4. Profile
      if (data.profile) {
        const p = data.profile;
        await connection.query(
          `INSERT INTO portfolio_profile (id, name, brand_name, role, sub_role, tagline, short_bio, bio, email, phone, address, linkedin, github, instagram, resume_url)
           VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
             name=VALUES(name), brand_name=VALUES(brand_name), role=VALUES(role),
             sub_role=VALUES(sub_role), tagline=VALUES(tagline), short_bio=VALUES(short_bio),
             bio=VALUES(bio), email=VALUES(email), phone=VALUES(phone), address=VALUES(address),
             linkedin=VALUES(linkedin), github=VALUES(github), instagram=VALUES(instagram), resume_url=VALUES(resume_url)`,
          [
            p.name || "",
            p.brandName || "RIZZ",
            p.role || "",
            p.subRole || "",
            p.tagline || "",
            p.shortBio || "",
            p.bio || "",
            p.email || "",
            p.phone || "",
            p.address || "",
            p.linkedin || "",
            p.github || "",
            p.instagram || "",
            p.resumeUrl || "",
          ]
        );
      }

      // 5. Metrics
      if (data.metrics && data.metrics.length > 0) {
        for (let i = 0; i < data.metrics.length; i++) {
          const m = data.metrics[i];
          await connection.query(
            `INSERT INTO portfolio_metrics (id, label, value, prefix, suffix, description, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE label=VALUES(label), value=VALUES(value), description=VALUES(description)`,
            [m.id, m.label, m.value, m.prefix || "", m.suffix || "", m.description || "", i]
          );
        }
      }

      // 6. Remotion Banner
      if (data.bannerConfig) {
        const b = data.bannerConfig;
        await connection.query(
          `INSERT INTO portfolio_banner (id, headline_text, sub_text, ticker_items, accent_color, video_speed, show_particles)
           VALUES (1, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
             headline_text=VALUES(headline_text), sub_text=VALUES(sub_text),
             ticker_items=VALUES(ticker_items), accent_color=VALUES(accent_color),
             video_speed=VALUES(video_speed), show_particles=VALUES(show_particles)`,
          [
            b.headlineText || "MUHAMMAD NUR RIFQI BAHARIS",
            b.subText || "",
            JSON.stringify(b.tickerItems || []),
            b.accentColor || "#ff6a16",
            b.videoSpeed || 1.0,
            b.showParticles ? 1 : 0,
          ]
        );
      }

      // 7. SEO
      if (data.seo) {
        const s = data.seo;
        await connection.query(
          `INSERT INTO portfolio_seo (id, meta_title, meta_description, keywords, canonical_url, og_image, author, site_name, twitter_handle, google_site_verification)
           VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
             meta_title=VALUES(meta_title), meta_description=VALUES(meta_description),
             keywords=VALUES(keywords), canonical_url=VALUES(canonical_url),
             og_image=VALUES(og_image), author=VALUES(author), site_name=VALUES(site_name),
             twitter_handle=VALUES(twitter_handle), google_site_verification=VALUES(google_site_verification)`,
          [
            s.metaTitle || "",
            s.metaDescription || "",
            JSON.stringify(s.keywords || []),
            s.canonicalUrl || "",
            s.ogImage || "",
            s.author || "",
            s.siteName || "",
            s.twitterHandle || "",
            s.googleSiteVerification || "",
          ]
        );
      }

      console.log("✓ Seluruh data awal berhasil disinkronkan ke MySQL!");
    }

    console.log("==========================================");
    console.log("✓ SETUP DATABASE MYSQL BERHASIL SELESAI!");
    console.log(`Database '${DB_NAME}' dapat dicek di phpMyAdmin:`);
    console.log("http://localhost/phpmyadmin");
    console.log("==========================================");
  } catch (err) {
    console.error("❌ Gagal setup database MySQL:", err.message);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

main();
