export interface ProfileData {
  name: string;
  brandName: string;
  role: string;
  subRole: string;
  tagline: string;
  bio: string;
  shortBio: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  github?: string;
  instagram?: string;
  resumeUrl?: string;
}

export interface MetricItem {
  id: string;
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  description: string;
  iconName: string;
  deliverables: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  client: string;
  year: string;
  description: string;
  image: string;
  videoUrl?: string;
  embedUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  type: "work" | "education" | "organization";
  image?: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number; icon?: string }[];
}

export interface RemotionBannerConfig {
  headlineText: string;
  subText: string;
  tickerItems: string[];
  accentColor: string;
  videoSpeed: number;
  showParticles: boolean;
}

export interface SeoConfig {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonicalUrl: string;
  ogImage: string;
  author: string;
  siteName: string;
  twitterHandle?: string;
  googleSiteVerification?: string;
}

export interface PortfolioData {
  profile: ProfileData;
  metrics: MetricItem[];
  services: ServiceItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  skillCategories: SkillCategory[];
  bannerConfig: RemotionBannerConfig;
  seo?: SeoConfig;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}
