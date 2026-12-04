export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  tags: string[];
  publishedAt: string;
  publishedLabel: string;
  readingTime: string;
  author: string;
  authorRole: string;
  coverImage: string;
  coverAlt: string;
  ctaLabel?: string;
  ctaHref?: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "bye-composer-laravel-dan-ekosistem-rust",
    title: "Bye Composer? Sobat Laravel, Ada Apa Dengan Rust?",
    subtitle: "Sobat Laravel: Ada Apa Dengan Rust",
    excerpt:
      "Mengulas gelombang tooling backend modern berbasis Rust di ekosistem PHP dan Laravel, mulai dari performa manajemen dependensi, runtime FrankenPHP, hingga strategi adaptasi developer web masa kini.",
    category: "Backend & Performance",
    tags: [
      "Laravel",
      "Rust",
      "Composer",
      "PHP Performance",
      "Backend Architecture",
      "RIZZ Studio",
    ],
    publishedAt: "2026-11-18",
    publishedLabel: "18 November 2026",
    readingTime: "5 menit baca",
    author: "Muhammad Nur Rifqi Baharis",
    authorRole: "IT System Specialist & Full Stack Developer",
    coverImage: "/uploads/blog-laravel-rust.webp",
    coverAlt: "Bye Composer - Sobat Laravel Ada Apa Dengan Rust oleh RIZZ-Std",
    ctaLabel: "Diskusi Arsitektur Laravel",
    ctaHref:
      "https://wa.me/6287837214927?text=Halo%20Rifqi%2C%20saya%20tertarik%20diskusi%20tentang%20artikel%20Laravel%20dan%20Rust",
    sections: [
      {
        heading: "Mengapa Nama Rust Makin Sering Terdengar di Komunitas Laravel?",
        paragraphs: [
          "Selama lebih dari satu dekade, Composer menjadi tulang punggung manajemen dependensi di ekosistem PHP dan Laravel. Hampir setiap proyek produksi bergantung pada `composer install` dan autoloader PSR-4 untuk menyatukan package.",
          "Namun belakangan ini muncul tren baru di dunia web engineering: penulisan ulang CLI tools, package resolver, parser, hingga server runtime menggunakan Rust. Contohnya sudah sukses lebih dulu di ekosistem JavaScript lewat Vite/Rolldown, Biome, dan uv di Python.",
        ],
        bullets: [
          "Eksekusi paralel berkecepatan native tanpa beban garbage collector.",
          "Konsumsi memori jauh lebih rendah saat melakukan resolusi dependensi skala besar.",
          "Pengalaman developer (DX) lebih instan untuk pipeline CI/CD maupun deployment container.",
        ],
      },
      {
        heading: "Apakah Composer Akan Benar-Benar Digantikan?",
        paragraphs: [
          "Headline 'Bye Composer' bukan berarti ekosistem package Laravel langsung runtuh dalam semalam. Ekosistem Packagist, Laravel Forge, serta ribuan package PHP yang sudah stabil tetap mengandalkan spesifikasi `composer.json`.",
          "Yang berubah adalah lapisan tooling di sekelilingnya: resolver paralel, pre-compiler, serta runtime HTTP modern seperti FrankenPHP (berbasis Go + Caddy) maupun native extension PHP yang ditulis dengan Rust lewat `ext-php-rs` untuk komputasi berat.",
        ],
        callout:
          "Developer Laravel yang siap menghadapi tren baru tidak perlu meninggalkan PHP, melainkan memahami kapan logika bisnis tetap di Laravel dan kapan komputasi intensif dibantu native module atau worker berkinerja tinggi.",
      },
      {
        heading: "Langkah Praktis untuk Developer Laravel Indonesia",
        paragraphs: [
          "Jika kamu saat ini membangun aplikasi web dengan Laravel 11 atau Laravel 12, fokus utama tetap pada arsitektur bersih, optimasi query database, queue worker, serta caching.",
          "Namun mulai melirik cara kerja native binary tooling dan FFI/Rust memberi nilai tambah besar ketika aplikasi mulai menangani pemrosesan file massal, enkripsi berat, atau layanan microservice berlatensi rendah.",
        ],
        bullets: [
          "Optimalkan OPcache, Redis, dan Octane/FrankenPHP sebelum menulis ulang ke bahasa lain.",
          "Pelajari dasar ownership dan memory safety di Rust sebagai investasi skill backend jangka panjang.",
          "Gunakan benchmark nyata sebelum memutuskan migrasi komponen sistem di produksi.",
        ],
      },
    ],
  },
  {
    slug: "tragedi-21-oktober-bug-dan-keamanan-php",
    title: "Tragedi 21 Oktober: Mengulik Bug, Celah Shell, dan Bahaya Keamanan PHP",
    subtitle: "Ngulik Sedikit: Bug dan Bahaya Teknologi",
    excerpt:
      "Studi reflektif mengenai celah keamanan web pada aplikasi PHP dan Node.js: bagaimana backdoor shell menyusup melalui form upload, misconfiguration server, hingga langkah mitigasi wajib di produksi.",
    category: "Security & Engineering",
    tags: [
      "Keamanan PHP",
      "Web Security",
      "Bug Bounty",
      "Backdoor Shell",
      "Laravel Security",
      "Cyber Hygiene",
    ],
    publishedAt: "2026-10-21",
    publishedLabel: "21 Oktober 2026",
    readingTime: "6 menit baca",
    author: "Muhammad Nur Rifqi Baharis",
    authorRole: "IT System Specialist & Full Stack Developer",
    coverImage: "/uploads/blog-php-tragedi-21-oktober.webp",
    coverAlt: "Tragedi 21 Oktober - Bug dan Bahaya Teknologi PHP Security oleh RIZZ-Std",
    ctaLabel: "Konsultasi Audit Keamanan Web",
    ctaHref:
      "https://wa.me/6287837214927?text=Halo%20Rifqi%2C%20saya%20ingin%20konsultasi%20keamanan%20website%20dan%20server",
    sections: [
      {
        heading: "Pintu Terbuka di Balik Aplikasi yang Terlihat Normal",
        paragraphs: [
          "Sebagian besar insiden peretasan pada website PHP maupun Node.js bukan berawal dari serangan zero-day yang rumit, melainkan dari celah klasik yang luput saat deadline rilis semakin dekat.",
          "Salah satu kasus paling sering terjadi adalah fitur upload file (seperti foto profil, lampiran PDF, atau dokumen PPDB) yang hanya memvalidasi ekstensi di sisi browser atau gagal memblokir eksekusi skrip di direktori penyimpanan publik.",
        ],
        bullets: [
          "Validasi MIME type tidak diverifikasi ulang di server.",
          "Folder `uploads/` dibiarkan mengizinkan eksekusi file `.php`, `.phtml`, atau skrip lain.",
          "Dependensi pihak ketiga dan versi PHP lama tidak pernah mendapat patch keamanan.",
        ],
      },
      {
        heading: "Dampak Rantai Bug di Lingkungan Produksi",
        paragraphs: [
          "Ketika satu file web shell berhasil masuk, penyerang bisa membaca variabel `.env`, mengambil kredensial database MySQL/PostgreSQL, mengubah halaman utama (defacement), hingga menjadikan server sebagai bot pengiriman spam.",
          "Kerugian terbesarnya bukan hanya downtime website, tetapi hilangnya kepercayaan pengguna dan potensi kebocoran data sensitif institusi.",
        ],
        callout:
          "Keamanan bukan fitur tambahan di akhir proyek. Desain izin akses, sanitasi input, dan konfigurasi server harus sudah terkunci sejak hari pertama pengembangan.",
      },
      {
        heading: "Checklist Wajib Sebelum Deploy ke Server Produksi",
        paragraphs: [
          "Di setiap proyek yang saya kerjakan, baik aplikasi sekolah, pondok pesantren, maupun company profile, ada beberapa kontrol standar yang tidak boleh ditawar:",
        ],
        bullets: [
          "Simpan file upload dengan nama acak (UUID/hash) di luar web root atau matikan eksekusi PHP di folder storage.",
          "Aktifkan HTTPS/SSL 100%, HTTP Security Headers (CSP, X-Frame-Options, HSTS), dan proteksi CSRF/XSS bawaan framework.",
          "Pisahkan hak akses user database (principle of least privilege) dan lakukan backup otomatis harian.",
          "Pantau log error serta aktivitas mencurigakan secara berkala.",
        ],
      },
    ],
  },
  {
    slug: "collab-project-mahasiswa-tugas-akhir-portofolio",
    title: "Collab Project Mahasiswa & Pelajar: Bikin Tugas Akhir Jadi Portofolio Nyata",
    subtitle: "Info Buat Kalian: Project Bersama",
    excerpt:
      "Program kolaborasi terbuka untuk mahasiswa dan pelajar agar proyek tugas akhir atau belajar tidak berakhir mangkrak di GitHub, lengkap dengan PRD terstruktur, jaminan aplikasi terpakai, serta free hosting dan deploy.",
    category: "Collaboration & Career",
    tags: [
      "Collab Project",
      "Tugas Akhir Informatika",
      "Portofolio Developer",
      "Mahasiswa IT",
      "Free Hosting",
      "PRD Project",
    ],
    publishedAt: "2026-11-28",
    publishedLabel: "28 November 2026",
    readingTime: "4 menit baca",
    author: "Muhammad Nur Rifqi Baharis",
    authorRole: "IT System Specialist & Full Stack Developer",
    coverImage: "/uploads/blog-collab-project-mahasiswa.webp",
    coverAlt: "Program Collab Project untuk Mahasiswa dan Pelajar oleh RIZZ-Std",
    ctaLabel: "Gabung Collab Project via WhatsApp",
    ctaHref:
      "https://wa.me/6287837214927?text=Halo%20Rifqi%2C%20saya%20mahasiswa%2Fpelajar%20yang%20tertarik%20ikut%20Program%20Collab%20Project",
    sections: [
      {
        heading: "Masalah Klasik Proyek Tugas Akhir: Capek Bikin, Lalu Mangkrak di GitHub",
        paragraphs: [
          "Banyak mahasiswa IT dan pelajar SMK/kuliah menghabiskan berbulan-bulan membangun sistem untuk tugas akhir atau proyek kelas, namun begitu sidang selesai, kodenya hanya diam di repository lokal tanpa pernah dipakai pengguna sungguhan.",
          "Padahal di dunia kerja dan rekrutmen teknologi, rekruter lebih menghargai aplikasi yang live, teruji di lapangan, punya dokumentasi jelas, dan benar-benar memecahkan masalah nyata.",
        ],
      },
      {
        heading: "Apa Saja Benefit yang Didapat di Program Collab Project Ini?",
        paragraphs: [
          "Melalui inisiatif Collab Project di RIZZ Studio, mahasiswa dan pelajar diajak berkolaborasi mengerjakan sistem nyata dengan standar produksi:",
        ],
        bullets: [
          "PRD (Product Requirements Document) sudah disiapkan agar alur fitur dan target rilis jelas sejak awal.",
          "Free hosting dan bantuan proses deploy hingga aplikasi bisa diakses publik via HTTPS.",
          "Jaminan aplikasi digunakan pada skenario nyata atau mitra kolaborasi.",
          "Hasil karya resmi masuk sebagai portofolio profesional yang siap dipresentasikan ke klien maupun perusahaan.",
        ],
        callout:
          "Cocok untuk mahasiswa S1 Informatika, Sistem Informasi, maupun pelajar rekayasa perangkat lunak yang ingin naik level dari sekadar tugas kampus menjadi developer siap kerja.",
      },
      {
        heading: "Cara Mendaftar dan Memulai Kolaborasi",
        paragraphs: [
          "Kamu cukup menyiapkan CV atau ringkasan skill saat ini (frontend, backend Laravel/Next.js, mobile Flutter, atau UI/UX), lalu hubungi kami untuk mencocokkan modul proyek yang sedang dibuka.",
          "Syarat dan ketentuan berlaku agar setiap anggota tim berkomitmen penuh sampai sistem berhasil rilis dan dipakai pengguna.",
        ],
      },
    ],
  },
  {
    slug: "3-bundle-aplikasi-belajar-python-laravel-flutter",
    title: "3 Bundle Aplikasi Buat Belajar: Python, Laravel, dan Flutter (Verified Cempaka Group)",
    subtitle: "Info Buat Kalian Yang Mau Belajar",
    excerpt:
      "Tiga bundle starter aplikasi lintas teknologi: Python untuk otomasi & sistem cerdas, Laravel PHP untuk backend web modern, serta Flutter untuk aplikasi Android/kiosk multi-platform.",
    category: "Full-Stack Learning",
    tags: [
      "Belajar Python",
      "Belajar Laravel",
      "Belajar Flutter",
      "Bundle Aplikasi",
      "Cempaka Group",
      "Full Stack Starter",
    ],
    publishedAt: "2026-12-01",
    publishedLabel: "1 Desember 2026",
    readingTime: "5 menit baca",
    author: "Muhammad Nur Rifqi Baharis",
    authorRole: "IT System Specialist & Full Stack Developer",
    coverImage: "/uploads/blog-3-bundle-aplikasi-belajar.webp",
    coverAlt: "3 Bundle Aplikasi Buat Lu Belajar Python Laravel Flutter Verified By Cempaka Group",
    ctaLabel: "Tanya Akses 3 Bundle Belajar",
    ctaHref:
      "https://wa.me/6287837214927?text=Halo%20Rifqi%2C%20saya%20ingin%20tanya%20tentang%203%20Bundle%20Aplikasi%20Belajar%20(Python%2C%20Laravel%2C%20Flutter)",
    sections: [
      {
        heading: "Belajar Lebih Cepat Lewat Studi Kasus Lintas Stack",
        paragraphs: [
          "Kesulitan terbesar saat belajar pemrograman adalah bingung menghubungkan teori sintaks dengan aplikasi sungguhan. Karena itu, tersusunlah 3 bundle aplikasi lintas stack yang sudah diverifikasi bersama Cempaka Group agar proses belajar langsung menyentuh arsitektur nyata.",
        ],
      },
      {
        heading: "Isi 3 Bundle Teknologi yang Dipelajari",
        paragraphs: [
          "Ketiga teknologi dipilih karena saling melengkapi kebutuhan industri perangkat lunak saat ini:",
        ],
        bullets: [
          "Python: Pemrosesan data, skrip otomasi, NLP/AI preprocessing, serta integrasi API ringan untuk fitur sistem pakar atau analitik.",
          "Laravel (PHP): Membangun REST API, sistem informasi terstruktur, autentikasi multi-role, manajemen database relasional, dan panel admin yang aman.",
          "Flutter: Membangun antarmuka mobile dan aplikasi client/kiosk responsif dari satu codebase dengan performa native.",
        ],
        callout:
          "Dengan mempelajari bagaimana Python, Laravel, dan Flutter berkomunikasi lewat API, kamu tidak hanya menguasai satu bahasa, tetapi memahami alur sistem end-to-end.",
      },
      {
        heading: "Siapa yang Cocok Menggunakan Bundle Ini?",
        paragraphs: [
          "Bundle ini dirancang untuk pelajar SMK RPL, mahasiswa informatika, maupun developer pemula yang ingin memahami pola struktur folder rapi, alur autentikasi, manajemen state, hingga praktik deployment.",
          "Jika ingin berdiskusi atau mencoba langsung studi kasusnya, silakan hubungi kontak resmi melalui WhatsApp atau email kolaborasi.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
