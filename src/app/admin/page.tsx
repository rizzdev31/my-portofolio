"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  User,
  Sparkles,
  Layers,
  FolderGit2,
  Clock,
  Mail,
  Save,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Edit3,
  Server,
  Code2,
  Film,
  Palette,
  Menu,
  X,
  Search,
  Globe,
  Github,
  Tag,
  Briefcase,
  GraduationCap,
  Building2,
  MapPin,
  Check,
  AlertTriangle,
  ChevronRight,
  Eye,
  Image as ImageIcon,
  ShieldCheck,
  Cpu,
  Filter,
  TrendingUp,
  Share2,
  CheckCircle,
  Upload,
} from "lucide-react";
import {
  PortfolioData,
  ContactMessage,
  ServiceItem,
  ProjectItem,
  ExperienceItem,
  SeoConfig,
} from "@/types/portfolio";
import { InteractiveBannerPlayer } from "@/remotion/InteractiveBannerPlayer";

const PROJECT_PRESET_IMAGES = [
  "/img/project/1.png",
  "/img/project/2.png",
  "/img/project/3.png",
  "/img/project/4.png",
  "/img/project/5.png",
  "/img/project/6.png",
];

const SERVICE_ICON_OPTIONS = [
  "Server",
  "Code2",
  "Palette",
  "Film",
  "Layers",
  "Sparkles",
  "ShieldCheck",
  "Cpu",
  "Globe",
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "overview" | "profile" | "remotion" | "services" | "projects" | "experience" | "seo" | "messages"
  >("overview");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  const [data, setData] = useState<PortfolioData | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dbStatus, setDbStatus] = useState<{ connected: boolean; type: string }>({
    connected: true,
    type: "MySQL (XAMPP)",
  });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setUploadError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Gagal mengunggah gambar");
      }

      setProjectForm((prev) => ({
        ...prev,
        image: result.url,
      }));
    } catch (err: any) {
      setUploadError(err.message || "Gagal mengunggah gambar");
    } finally {
      setUploadingImage(false);
    }
  };

  // Fetch Session, Portfolio Data & Messages
  useEffect(() => {
    async function init() {
      try {
        // Check session
        const authRes = await fetch("/api/auth/me");
        if (!authRes.ok) {
          router.push("/login");
          return;
        }
        const authData = await authRes.json();
        setUser(authData.user);

        // Fetch portfolio data
        const dataRes = await fetch("/api/portfolio");
        if (dataRes.ok) {
          const fetchedData = await dataRes.json();
          setData(fetchedData);
          if (fetchedData._dbConnected !== undefined) {
            setDbStatus({
              connected: Boolean(fetchedData._dbConnected),
              type: fetchedData._dbType || "MySQL (XAMPP)",
            });
          }
        }

        // Fetch messages
        const msgRes = await fetch("/api/contact");
        if (msgRes.ok) {
          const fetchedMsgs = await msgRes.json();
          setMessages(fetchedMsgs);
        }
      } catch (err) {
        console.error("Dashboard init error:", err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  const handleSaveData = async () => {
    if (!data) return;
    setSaving(true);
    setSaveSuccess(false);
    setSaveError("");

    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const resJson = await res.json();
      if (!res.ok) {
        throw new Error(resJson.error || "Gagal menyimpan perubahan.");
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err: any) {
      setSaveError(err.message || "Gagal menyimpan ke server.");
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // CRUD MODAL & FILTER STATES
  // ==========================================

  // 1. Projects State
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState<ProjectItem>({
    id: "",
    title: "",
    category: "Full Stack Web & IT",
    client: "",
    year: "2026",
    description: "",
    image: "/img/project/1.png",
    demoUrl: "",
    githubUrl: "",
    featured: true,
    tags: ["Next.js", "React"],
  });
  const [projectSearch, setProjectSearch] = useState("");
  const [projectCategoryFilter, setProjectCategoryFilter] = useState("all");

  // 2. Services State
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<ServiceItem>({
    id: "",
    title: "",
    slug: "",
    shortDesc: "",
    description: "",
    iconName: "Server",
    deliverables: ["Full Architecture", "Deployment", "Support"],
  });
  const [serviceDeliverablesInput, setServiceDeliverablesInput] = useState("");

  // 3. Experience State
  const [experienceModalOpen, setExperienceModalOpen] = useState(false);
  const [editingExperienceId, setEditingExperienceId] = useState<string | null>(null);
  const [experienceForm, setExperienceForm] = useState<ExperienceItem>({
    id: "",
    role: "",
    company: "",
    period: "2024 - Sekarang",
    location: "Jawa Timur, Indonesia",
    type: "work",
    description: ["Tanggung jawab utama proyek dan implementasi sistem."],
  });
  const [experienceDescInput, setExperienceDescInput] = useState("");
  const [experienceTypeFilter, setExperienceTypeFilter] = useState<
    "all" | "work" | "education" | "organization"
  >("all");

  // 4. Remotion Ticker Item Input
  const [newTickerInput, setNewTickerInput] = useState("");

  // 5. SEO Keywords Input
  const [newKeywordInput, setNewKeywordInput] = useState("");

  // 6. Delete Confirmation State
  const [deleteConfirm, setDeleteConfirm] = useState<{
    type: "project" | "service" | "experience";
    id: string;
    title: string;
  } | null>(null);

  // ==========================================
  // CRUD HANDLERS
  // ==========================================

  // --- PROJECT HANDLERS ---
  const handleOpenAddProject = () => {
    setEditingProjectId(null);
    setProjectForm({
      id: "proj-" + Date.now(),
      title: "",
      category: "Full Stack Web & IT",
      client: "",
      year: new Date().getFullYear().toString(),
      description: "",
      image: "/img/project/1.png",
      demoUrl: "",
      githubUrl: "",
      featured: true,
      tags: ["Next.js", "Tailwind CSS"],
    });
    setProjectModalOpen(true);
  };

  const handleOpenEditProject = (item: ProjectItem) => {
    setEditingProjectId(item.id);
    setProjectForm({ ...item, tags: [...item.tags] });
    setProjectModalOpen(true);
  };

  const handleSaveProjectModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !projectForm.title.trim()) return;

    if (editingProjectId) {
      setData({
        ...data,
        projects: data.projects.map((p) => (p.id === editingProjectId ? { ...projectForm } : p)),
      });
    } else {
      setData({
        ...data,
        projects: [projectForm, ...data.projects],
      });
    }
    setProjectModalOpen(false);
    setEditingProjectId(null);
  };

  // --- SERVICE HANDLERS ---
  const handleOpenAddService = () => {
    setEditingServiceId(null);
    const initialForm: ServiceItem = {
      id: "serv-" + Date.now(),
      title: "",
      slug: "",
      shortDesc: "",
      description: "",
      iconName: "Server",
      deliverables: ["Full Stack Architecture", "Deployment & CI/CD", "Monitoring"],
    };
    setServiceForm(initialForm);
    setServiceDeliverablesInput(initialForm.deliverables.join("\n"));
    setServiceModalOpen(true);
  };

  const handleOpenEditService = (item: ServiceItem) => {
    setEditingServiceId(item.id);
    setServiceForm({ ...item, deliverables: [...item.deliverables] });
    setServiceDeliverablesInput(item.deliverables.join("\n"));
    setServiceModalOpen(true);
  };

  const handleSaveServiceModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !serviceForm.title.trim()) return;

    const finalSlug =
      serviceForm.slug.trim() ||
      serviceForm.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const deliverablesArray = serviceDeliverablesInput
      .split("\n")
      .map((d) => d.trim())
      .filter(Boolean);

    const itemToSave: ServiceItem = {
      ...serviceForm,
      slug: finalSlug,
      deliverables: deliverablesArray.length > 0 ? deliverablesArray : serviceForm.deliverables,
    };

    if (editingServiceId) {
      setData({
        ...data,
        services: data.services.map((s) => (s.id === editingServiceId ? itemToSave : s)),
      });
    } else {
      setData({
        ...data,
        services: [...data.services, itemToSave],
      });
    }
    setServiceModalOpen(false);
    setEditingServiceId(null);
  };

  // --- EXPERIENCE HANDLERS ---
  const handleOpenAddExperience = () => {
    setEditingExperienceId(null);
    const initialForm: ExperienceItem = {
      id: "exp-" + Date.now(),
      role: "",
      company: "",
      period: "2024 - Sekarang",
      location: "Jawa Timur, Indonesia",
      type: "work",
      description: ["Uraian peran dan tanggung jawab sistem."],
    };
    setExperienceForm(initialForm);
    setExperienceDescInput(initialForm.description.join("\n"));
    setExperienceModalOpen(true);
  };

  const handleOpenEditExperience = (item: ExperienceItem) => {
    setEditingExperienceId(item.id);
    setExperienceForm({ ...item, description: [...item.description] });
    setExperienceDescInput(item.description.join("\n"));
    setExperienceModalOpen(true);
  };

  const handleSaveExperienceModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !experienceForm.role.trim()) return;

    const descArray = experienceDescInput
      .split("\n")
      .map((d) => d.trim())
      .filter(Boolean);

    const itemToSave: ExperienceItem = {
      ...experienceForm,
      description: descArray.length > 0 ? descArray : experienceForm.description,
    };

    if (editingExperienceId) {
      setData({
        ...data,
        experiences: data.experiences.map((exp) =>
          exp.id === editingExperienceId ? itemToSave : exp
        ),
      });
    } else {
      setData({
        ...data,
        experiences: [itemToSave, ...data.experiences],
      });
    }
    setExperienceModalOpen(false);
    setEditingExperienceId(null);
  };

  // --- REMOTION TICKER HANDLERS ---
  const handleAddTickerItem = () => {
    if (!data || !newTickerInput.trim()) return;
    setData({
      ...data,
      bannerConfig: {
        ...data.bannerConfig,
        tickerItems: [...data.bannerConfig.tickerItems, newTickerInput.trim()],
      },
    });
    setNewTickerInput("");
  };

  const handleRemoveTickerItem = (idxToRemove: number) => {
    if (!data) return;
    setData({
      ...data,
      bannerConfig: {
        ...data.bannerConfig,
        tickerItems: data.bannerConfig.tickerItems.filter((_, idx) => idx !== idxToRemove),
      },
    });
  };

  // --- SEO KEYWORDS HANDLERS ---
  const handleAddKeyword = () => {
    if (!data || !newKeywordInput.trim()) return;
    const currentKeywords = data.seo?.keywords || [];
    if (currentKeywords.includes(newKeywordInput.trim())) return;
    setData({
      ...data,
      seo: {
        ...(data.seo || defaultSeo),
        keywords: [...currentKeywords, newKeywordInput.trim()],
      },
    });
    setNewKeywordInput("");
  };

  const handleRemoveKeyword = (keywordToRemove: string) => {
    if (!data) return;
    const currentKeywords = data.seo?.keywords || [];
    setData({
      ...data,
      seo: {
        ...(data.seo || defaultSeo),
        keywords: currentKeywords.filter((k) => k !== keywordToRemove),
      },
    });
  };

  // --- DELETE CONFIRMATION HANDLER ---
  const handleConfirmDelete = () => {
    if (!data || !deleteConfirm) return;
    if (deleteConfirm.type === "project") {
      setData({
        ...data,
        projects: data.projects.filter((p) => p.id !== deleteConfirm.id),
      });
    } else if (deleteConfirm.type === "service") {
      setData({
        ...data,
        services: data.services.filter((s) => s.id !== deleteConfirm.id),
      });
    } else if (deleteConfirm.type === "experience") {
      setData({
        ...data,
        experiences: data.experiences.filter((e) => e.id !== deleteConfirm.id),
      });
    }
    setDeleteConfirm(null);
  };

  // Helper Icon Renderer
  const renderServiceIcon = (iconName: string, className = "w-5 h-5") => {
    switch (iconName?.toLowerCase()) {
      case "server":
        return <Server className={className} />;
      case "code2":
      case "code":
        return <Code2 className={className} />;
      case "film":
      case "video":
        return <Film className={className} />;
      case "palette":
      case "design":
        return <Palette className={className} />;
      case "shieldcheck":
      case "shield":
        return <ShieldCheck className={className} />;
      case "sparkles":
        return <Sparkles className={className} />;
      case "cpu":
        return <Cpu className={className} />;
      case "globe":
        return <Globe className={className} />;
      default:
        return <Layers className={className} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#070709] flex flex-col items-center justify-center text-white">
        <div className="w-10 h-10 rounded-full border-3 border-theme border-t-transparent animate-spin mb-4" />
        <p className="text-sm font-mono text-white/60 tracking-wider">Loading CMS Workspace...</p>
      </div>
    );
  }

  if (!data) return null;

  const defaultSeo: SeoConfig = {
    metaTitle: `${data.profile.name} (${data.profile.brandName}) — ${data.profile.role}`,
    metaDescription:
      data.profile.shortBio || data.profile.bio || "Portfolio & Profil Profesional Muhammad Nur Rifqi Baharis",
    keywords: [
      "Muhammad Nur Rifqi Baharis",
      "RIZZ",
      "IT System Specialist",
      "Full Stack Developer Pasuruan",
      "Web Developer Sidoarjo",
      "Mahasiswa S1 Informatika UMSIDA",
    ],
    canonicalUrl: "https://rizzportfolio.com",
    ogImage: "/logos/logo-rizz.png",
    author: data.profile.name,
    siteName: "RIZZ Portfolio Studio",
    twitterHandle: "@rifqi_rizz",
    googleSiteVerification: "",
  };

  const currentSeo = data.seo || defaultSeo;

  const calculateSeoScore = () => {
    const s = currentSeo;
    let score = 0;
    const titleLen = s.metaTitle?.length || 0;
    const descLen = s.metaDescription?.length || 0;
    const kwCount = s.keywords?.length || 0;

    if (titleLen >= 35 && titleLen <= 70) score += 25;
    else if (titleLen > 0) score += 12;

    if (descLen >= 100 && descLen <= 180) score += 30;
    else if (descLen > 0) score += 15;

    if (kwCount >= 6) score += 20;
    else if (kwCount >= 3) score += 12;
    else if (kwCount > 0) score += 5;

    if (s.canonicalUrl && s.canonicalUrl.startsWith("http")) score += 15;

    if (s.ogImage) score += 10;

    return Math.min(score, 100);
  };

  const seoScore = calculateSeoScore();
  const unreadMessagesCount = messages.filter((m) => !m.read).length;

  const cmsTabs = [
    { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
    { id: "profile", label: "Profile & About Info", icon: User },
    { id: "remotion", label: "Remotion Motion Banner", icon: Sparkles },
    { id: "services", label: "Services & Capabilities", icon: Layers, count: data.services.length },
    { id: "projects", label: "Portfolio Projects", icon: FolderGit2, count: data.projects.length },
    { id: "experience", label: "Experience & Education", icon: Clock, count: data.experiences.length },
    { id: "seo", label: "SEO & Search Optimizer", icon: Globe },
    {
      id: "messages",
      label: "Inquiries & Messages",
      icon: Mail,
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
    },
  ];

  const renderTabButton = (tab: (typeof cmsTabs)[0]) => {
    const Icon = tab.icon;
    const isActive = activeTab === tab.id;
    return (
      <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id as any)}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
          isActive
            ? "bg-gradient-to-r from-theme to-orange-600 text-white font-semibold shadow-md shadow-theme/30"
            : "text-white/65 hover:text-white hover:bg-white/[0.04]"
        }`}
      >
        <div className="flex items-center gap-3">
          <Icon className="w-4 h-4 shrink-0" />
          <span>{tab.label}</span>
        </div>
        {tab.badge ? (
          <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
            {tab.badge}
          </span>
        ) : tab.count !== undefined ? (
          <span
            className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
              isActive ? "bg-white/20 text-white" : "bg-white/5 text-white/40"
            }`}
          >
            {tab.count}
          </span>
        ) : null}
      </button>
    );
  };

  // Unique Project Categories
  const uniqueProjectCategories = Array.from(new Set(data.projects.map((p) => p.category)));

  // Filtered Projects
  const filteredProjects = data.projects.filter((p) => {
    const q = projectSearch.toLowerCase().trim();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.client.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));

    const matchesCat =
      projectCategoryFilter === "all" || p.category === projectCategoryFilter;

    return matchesSearch && matchesCat;
  });

  // Filtered Experiences
  const filteredExperiences = data.experiences.filter((e) => {
    if (experienceTypeFilter === "all") return true;
    return e.type === experienceTypeFilter;
  });

  return (
    <div className="min-h-screen bg-[#070709] text-white flex flex-col md:flex-row antialiased selection:bg-theme selection:text-white">
      {/* 1. LEFT PERMANENT SIDEBAR (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 lg:w-72 shrink-0 bg-[#0c0c10] border-r border-white/10 h-screen sticky top-0 z-30 select-none">
        {/* Brand & Studio Title */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-theme/25 to-black border border-theme/40 flex items-center justify-center p-1.5 shadow-lg shadow-theme/15 group-hover:border-theme transition-all">
              <Image
                src="/logos/logo-rizz-white.png"
                alt="Logo"
                width={30}
                height={30}
                className="object-contain"
                style={{ mixBlendMode: "screen" }}
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm tracking-wide text-white group-hover:text-theme transition-colors">
                  RIZZ CMS
                </span>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-theme/20 text-theme border border-theme/30">
                  STUDIO
                </span>
              </div>
              <span className="text-[10px] text-white/40 tracking-wider">
                Portfolio Management
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Categories */}
        <div className="flex-1 py-4 px-3 space-y-5 overflow-y-auto no-scrollbar">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-white/35 px-3 pb-2 font-semibold">
              Workspace
            </div>
            <div className="space-y-1">
              {cmsTabs.slice(0, 3).map((tab) => renderTabButton(tab))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-white/35 px-3 pb-2 font-semibold">
              Content &amp; Assets
            </div>
            <div className="space-y-1">
              {cmsTabs.slice(3, 6).map((tab) => renderTabButton(tab))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-white/35 px-3 pb-2 font-semibold">
              Online Visibility
            </div>
            <div className="space-y-1">
              {cmsTabs.slice(6, 7).map((tab) => renderTabButton(tab))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-white/35 px-3 pb-2 font-semibold">
              Inbox
            </div>
            <div className="space-y-1">
              {cmsTabs.slice(7).map((tab) => renderTabButton(tab))}
            </div>
          </div>
        </div>

        {/* Sidebar Footer User Info & Logout */}
        <div className="p-3 border-t border-white/10 bg-[#09090c]/80 space-y-2">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-theme/20 border border-theme/40 text-theme font-bold text-xs flex items-center justify-center shrink-0">
                {(user?.username || "Admin").slice(0, 2).toUpperCase()}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-white truncate">
                  {user?.username || "Admin"}
                </span>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Active Online
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              title="Logout dari CMS"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* 2. RIGHT WORKSPACE AREA */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#070709] min-h-screen">
        {/* Top Control Bar - NOT USING <header> TAG TO PREVENT MAIN.CSS OVERLAP */}
        <div
          role="region"
          aria-label="CMS Top Control Bar"
          className="sticky top-0 z-20 bg-[#0c0c10]/95 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4 w-full"
        >
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-theme hover:border-theme/40 transition-colors shrink-0"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-theme" /> : <Menu className="w-4 h-4" />}
            </button>

            {/* Breadcrumb Display */}
            <div className="flex items-center gap-2 text-xs text-white/50">
              <span className="hidden sm:inline">CMS Studio</span>
              <span className="hidden sm:inline">/</span>
              <span className="text-white font-bold flex items-center gap-1.5 truncate">
                <span className="w-2 h-2 rounded-full bg-theme shrink-0 animate-pulse"></span>
                {cmsTabs.find((t) => t.id === activeTab)?.label}
              </span>
            </div>

            {/* Database Status Indicator Pill */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono border transition-all"
              style={{
                backgroundColor: dbStatus.connected ? "rgba(16, 185, 129, 0.1)" : "rgba(245, 158, 11, 0.1)",
                borderColor: dbStatus.connected ? "rgba(16, 185, 129, 0.3)" : "rgba(245, 158, 11, 0.3)",
                color: dbStatus.connected ? "#34d399" : "#fbbf24",
              }}
              title={dbStatus.connected ? "Database SQL XAMPP Aktif & Terhubung!" : "Database SQL tidak terhubung, fallback ke JSON lokal."}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0 animate-pulse"
                style={{ backgroundColor: dbStatus.connected ? "#10b981" : "#f59e0b" }}
              />
              <span>{dbStatus.connected ? "MySQL XAMPP (portofolio_rizz)" : "Offline (JSON Mode)"}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* View Live Site Button */}
            <Link
              href="/"
              target="_blank"
              className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-theme/40 text-white/80 hover:text-white transition-all flex items-center gap-1.5 text-xs font-medium"
              title="Buka Website Utama"
            >
              <span className="hidden sm:inline">View Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            {/* Save Button */}
            <button
              onClick={handleSaveData}
              disabled={saving}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-theme to-orange-600 hover:brightness-110 active:scale-95 text-white font-semibold text-xs shadow-lg shadow-theme/25 flex items-center gap-2 transition-all cursor-pointer"
            >
              {saving ? (
                <>
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Simpan Perubahan</span>
                  <span className="sm:hidden">Simpan</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Floating Save/Error Toast Notification */}
        {saveSuccess && (
          <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2.5 text-xs font-medium text-emerald-300 bg-emerald-950/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-emerald-500/40 shadow-2xl shadow-emerald-950/50 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Perubahan Data Berhasil Disimpan Permanen!</span>
          </div>
        )}

        {saveError && (
          <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2.5 text-xs font-medium text-red-300 bg-red-950/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-red-500/40 shadow-2xl shadow-red-950/50 animate-fadeIn">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{saveError}</span>
          </div>
        )}

        {/* Mobile Horizontal Quick-Tab Strip */}
        <div
          className="md:hidden sticky top-[57px] z-10 bg-[#09090d]/95 backdrop-blur-md border-b border-white/10 px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {cmsTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-theme text-white shadow-sm font-semibold"
                    : "bg-white/5 text-white/70 hover:text-white border border-white/5"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label.split(" ")[0]}</span>
                {tab.badge && (
                  <span className="w-3.5 h-3.5 rounded-full bg-red-500 text-white text-[8px] font-bold flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Slide-Over Drawer */}
        {mobileMenuOpen && (
          <div
            className="md:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex animate-fadeIn"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div
              className="w-72 max-w-[85vw] bg-[#0c0c10] border-r border-white/10 h-full p-4 flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-theme/20 border border-theme/40 flex items-center justify-center p-1">
                    <Image
                      src="/logos/logo-rizz-white.png"
                      alt="Logo"
                      width={24}
                      height={24}
                      className="object-contain"
                      style={{ mixBlendMode: "screen" }}
                    />
                  </div>
                  <span className="font-extrabold text-sm text-white">RIZZ CMS</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-white/60 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 space-y-1.5 overflow-y-auto">
                {cmsTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id as any);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-medium transition-all ${
                        isActive
                          ? "bg-theme text-white shadow-md shadow-theme/30 font-semibold"
                          : "text-white/70 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{tab.label}</span>
                      </div>
                      {tab.badge && (
                        <span className="w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/10 mt-auto">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold hover:bg-red-500/20 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout dari CMS</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Workspace Canvas (Scrollable Main Content) */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {/* ==================================================== */}
          {/* TAB 1: OVERVIEW */}
          {/* ==================================================== */}
          {activeTab === "overview" && (
            <div className="space-y-6 animate-fadeIn">
              {/* Glass Welcome Banner */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#13131a] via-[#0d0d12] to-black border border-white/10 p-6 sm:p-8 shadow-xl">
                <div className="absolute top-0 right-0 w-80 h-80 bg-theme/10 rounded-full blur-[100px] pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-theme font-bold text-xs uppercase tracking-wider mb-2">
                    <Sparkles className="w-4 h-4" />
                    <span>RIZZ PORTFOLIO CMS STUDIO</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Welcome back, {data.profile.name}
                  </h2>
                  <p className="text-sm text-white/60 mt-1 max-w-2xl leading-relaxed">
                    Pusat kendali konten portfolio live, render animasi Remotion 4.0, kelola proyek, layanan, riwayat, serta pantau visibilitas pencarian Google &amp; SEO secara real-time.
                  </p>
                </div>
              </div>

              {/* Bento Metric Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* 1. Projects */}
                <div
                  onClick={() => setActiveTab("projects")}
                  className="cursor-pointer group p-5 rounded-2xl bg-[#0d0d12] border border-white/10 hover:border-amber-500/40 hover:bg-amber-500/[0.04] transition-all relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-amber-400/80 group-hover:translate-x-0.5 transition-transform flex items-center">
                      Kelola →
                    </span>
                  </div>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white block tracking-tight">
                    {data.projects.length}
                  </span>
                  <span className="text-xs font-semibold text-white/80 block mt-1">Total Proyek</span>
                  <span className="text-[11px] text-white/40">Portfolio live items</span>
                </div>

                {/* 2. Services */}
                <div
                  onClick={() => setActiveTab("services")}
                  className="cursor-pointer group p-5 rounded-2xl bg-[#0d0d12] border border-white/10 hover:border-cyan-500/40 hover:bg-cyan-500/[0.04] transition-all relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center">
                      <Layers className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400/80 group-hover:translate-x-0.5 transition-transform flex items-center">
                      Kelola →
                    </span>
                  </div>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white block tracking-tight">
                    {data.services.length}
                  </span>
                  <span className="text-xs font-semibold text-white/80 block mt-1">Layanan Aktif</span>
                  <span className="text-[11px] text-white/40">Pillar capabilities</span>
                </div>

                {/* 3. Experiences */}
                <div
                  onClick={() => setActiveTab("experience")}
                  className="cursor-pointer group p-5 rounded-2xl bg-[#0d0d12] border border-white/10 hover:border-purple-500/40 hover:bg-purple-500/[0.04] transition-all relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/30 flex items-center justify-center">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-purple-400/80 group-hover:translate-x-0.5 transition-transform flex items-center">
                      Kelola →
                    </span>
                  </div>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white block tracking-tight">
                    {data.experiences.length}
                  </span>
                  <span className="text-xs font-semibold text-white/80 block mt-1">Pengalaman</span>
                  <span className="text-[11px] text-white/40">Karir &amp; edukasi</span>
                </div>

                {/* 4. Messages */}
                <div
                  onClick={() => setActiveTab("messages")}
                  className="cursor-pointer group p-5 rounded-2xl bg-[#0d0d12] border border-white/10 hover:border-rose-500/40 hover:bg-rose-500/[0.04] transition-all relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    {unreadMessagesCount > 0 ? (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse">
                        {unreadMessagesCount} Baru
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-rose-400/80 group-hover:translate-x-0.5 transition-transform flex items-center">
                        Cek →
                      </span>
                    )}
                  </div>
                  <span className="text-3xl sm:text-4xl font-extrabold text-theme block tracking-tight">
                    {messages.length}
                  </span>
                  <span className="text-xs font-semibold text-white/80 block mt-1">Pesan Klien</span>
                  <span className="text-[11px] text-white/40">Inquiries masuk</span>
                </div>
              </div>

              {/* Bento Row 2: Profile, Remotion Preview & SEO Health */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* 1. Profile Card */}
                <div className="p-6 rounded-2xl bg-[#0d0d12] border border-white/10 flex flex-col justify-between gap-5 relative overflow-hidden">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-theme/20 to-black border border-theme/40 flex items-center justify-center p-2 shrink-0">
                      <Image
                        src="/logos/logo-rizz-white.png"
                        alt="Logo Rizz"
                        width={44}
                        height={44}
                        className="object-contain"
                        style={{ mixBlendMode: "screen" }}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-white truncate">{data.profile.name}</h3>
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          PRO
                        </span>
                      </div>
                      <p className="text-xs text-theme font-medium mt-0.5 truncate">{data.profile.role}</p>
                      <p className="text-xs text-white/50 truncate mt-0.5">{data.profile.address}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs text-white/40 font-mono truncate max-w-[140px]">{data.profile.email}</span>
                    <button
                      onClick={() => setActiveTab("profile")}
                      className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-theme/20 hover:text-theme border border-white/10 hover:border-theme/40 text-xs font-semibold text-white transition-all flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Profil</span>
                    </button>
                  </div>
                </div>

                {/* 2. Remotion 4.0 Status Card */}
                <div className="p-6 rounded-2xl bg-[#0d0d12] border border-white/10 flex flex-col justify-between gap-5 relative overflow-hidden">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 text-theme font-bold text-xs uppercase tracking-wider">
                        <Sparkles className="w-4 h-4" />
                        <span>Interactive Motion Engine</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-theme/15 text-theme border border-theme/30 font-bold">
                        Remotion 4.0
                      </span>
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Hero banner animasi menggunakan programmatic frame rendering dengan sinkronisasi props live.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">Current Headline:</span>
                      <span className="font-bold text-white font-mono truncate">{data.bannerConfig.headlineText}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">Theme Accent:</span>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: data.bannerConfig.accentColor }}
                        ></span>
                        <span className="font-mono text-white/80 font-bold">{data.bannerConfig.accentColor}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => setActiveTab("remotion")}
                      className="px-3 py-1.5 rounded-xl bg-theme/15 hover:bg-theme text-theme hover:text-white border border-theme/30 text-xs font-semibold transition-all flex items-center gap-1.5"
                    >
                      <span>Animasi Banner</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>

                {/* 3. SEO & Online Presence Card */}
                <div className="p-6 rounded-2xl bg-[#0d0d12] border border-white/10 flex flex-col justify-between gap-5 relative overflow-hidden">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                        <Globe className="w-4 h-4" />
                        <span>Search Engine Visibility</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold">
                        SEO {seoScore}/100
                      </span>
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Sitemap XML, Robots.txt, JSON-LD Schema.org, serta meta Google SERP aktif untuk visibilitas online maksimal.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">Google Rich Snippets:</span>
                      <span className="text-emerald-400 font-bold font-mono">Person &amp; Portfolio</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50">Target Keywords:</span>
                      <span className="font-mono text-white/80 font-bold">
                        {currentSeo.keywords?.length || 0} Terdaftar
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => setActiveTab("seo")}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 text-xs font-semibold transition-all flex items-center gap-1.5"
                    >
                      <span>Kelola SEO Optimizer</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 2: PROFILE & ABOUT */}
          {/* ==================================================== */}
          {activeTab === "profile" && (
            <div className="space-y-6 animate-fadeIn bg-[#0c0c10] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-bold text-white">Profile &amp; About Settings</h3>
                <p className="text-xs text-white/60">
                  Perbarui identitas, kontak, dan ringkasan bio yang diambil dari CV.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/70 block mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    value={data.profile.name}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, name: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1">Brand Name / Call Name</label>
                  <input
                    type="text"
                    value={data.profile.brandName}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, brandName: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1">Main Role Title</label>
                  <input
                    type="text"
                    value={data.profile.role}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, role: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1">Sub Role / Tag</label>
                  <input
                    type="text"
                    value={data.profile.subRole}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, subRole: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1">Alamat Email</label>
                  <input
                    type="email"
                    value={data.profile.email}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, email: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1">Nomor Telepon / WhatsApp</label>
                  <input
                    type="text"
                    value={data.profile.phone}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, phone: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1">LinkedIn URL</label>
                  <input
                    type="text"
                    value={data.profile.linkedin}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, linkedin: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1">Alamat Domisili</label>
                  <input
                    type="text"
                    value={data.profile.address}
                    onChange={(e) =>
                      setData({
                        ...data,
                        profile: { ...data.profile, address: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1">Tagline Utama</label>
                <input
                  type="text"
                  value={data.profile.tagline}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: { ...data.profile, tagline: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                />
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1">Bio Lengkap (Tentang Saya)</label>
                <textarea
                  rows={5}
                  value={data.profile.bio}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: { ...data.profile, bio: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme resize-none"
                />
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={handleSaveData}
                  disabled={saving}
                  className="btn-1 !py-2.5 !px-6 text-xs font-bold"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Info Profile</span>
                </button>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 3: REMOTION BANNER SETTINGS */}
          {/* ==================================================== */}
          {activeTab === "remotion" && (
            <div className="space-y-6 animate-fadeIn bg-[#0c0c10] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-theme font-bold text-xs uppercase tracking-wider mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>Remotion 4.0.540 Engine Config</span>
                </div>
                <h3 className="text-xl font-bold text-white">Interactive Motion Banner Controls</h3>
                <p className="text-xs text-white/60">
                  Ubah parameter animasi Remotion secara live. Efek perubahan akan langsung terlihat pada canvas di bawah dan halaman utama.
                </p>
              </div>

              {/* Live Canvas Preview */}
              <div className="max-w-2xl mx-auto">
                <InteractiveBannerPlayer
                  headlineText={data.bannerConfig.headlineText}
                  subText={data.bannerConfig.subText}
                  accentColor={data.bannerConfig.accentColor}
                  tickerItems={data.bannerConfig.tickerItems}
                />
              </div>

              {/* Form Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div>
                  <label className="text-xs text-white/70 block mb-1">Headline Text</label>
                  <input
                    type="text"
                    value={data.bannerConfig.headlineText}
                    onChange={(e) =>
                      setData({
                        ...data,
                        bannerConfig: { ...data.bannerConfig, headlineText: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1">Accent Theme Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={data.bannerConfig.accentColor}
                      onChange={(e) =>
                        setData({
                          ...data,
                          bannerConfig: { ...data.bannerConfig, accentColor: e.target.value },
                        })
                      }
                      className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <input
                      type="text"
                      value={data.bannerConfig.accentColor}
                      onChange={(e) =>
                        setData({
                          ...data,
                          bannerConfig: { ...data.bannerConfig, accentColor: e.target.value },
                        })
                      }
                      className="flex-1 px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme font-mono"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1">Subtitle Description</label>
                <input
                  type="text"
                  value={data.bannerConfig.subText}
                  onChange={(e) =>
                    setData({
                      ...data,
                      bannerConfig: { ...data.bannerConfig, subText: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-sm outline-none focus:border-theme"
                />
              </div>

              {/* Interactive Ticker Items Manager */}
              <div className="pt-2">
                <label className="text-xs text-white/70 block mb-2 font-medium">
                  Ticker Items (Running Text Animasi Remotion)
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {data.bannerConfig.tickerItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-dark-4 border border-white/10 text-xs font-mono text-white/90"
                    >
                      <span>{item}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTickerItem(idx)}
                        className="text-white/40 hover:text-red-400 transition-colors p-0.5"
                        title="Hapus ticker item"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 max-w-md">
                  <input
                    type="text"
                    value={newTickerInput}
                    onChange={(e) => setNewTickerInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddTickerItem();
                      }
                    }}
                    placeholder="Tambah item ticker (tekan Enter)..."
                    className="flex-1 px-3.5 py-2 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleAddTickerItem}
                    className="px-3 py-2 rounded-xl bg-theme/20 border border-theme/40 text-theme hover:bg-theme hover:text-white text-xs font-bold transition-all flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah</span>
                  </button>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={handleSaveData}
                  disabled={saving}
                  className="btn-1 !py-2.5 !px-6 text-xs font-bold"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Konfigurasi Remotion</span>
                </button>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 4: SERVICES & CAPABILITIES */}
          {/* ==================================================== */}
          {activeTab === "services" && (
            <div className="space-y-6 animate-fadeIn">
              {/* Header with Add Button */}
              <div className="bg-[#0c0c10] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-white">Services &amp; Capabilities</h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-bold">
                      {data.services.length} Layanan
                    </span>
                  </div>
                  <p className="text-xs text-white/60">
                    Kelola pilar penawaran spesialisasi IT, rekayasa perangkat lunak, dan desain kreatif.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenAddService}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-theme to-orange-600 hover:brightness-110 active:scale-95 text-white font-bold text-xs shadow-lg shadow-theme/25 flex items-center gap-2 transition-all shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Layanan</span>
                </button>
              </div>

              {/* Services Cards Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {data.services.map((serv, index) => (
                  <div
                    key={serv.id}
                    className="p-6 rounded-2xl bg-[#0c0c10] border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between group shadow-lg"
                  >
                    <div>
                      {/* Top Row: Icon + Title + Action Buttons */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0">
                            {renderServiceIcon(serv.iconName, "w-6 h-6")}
                          </div>
                          <div>
                            <span className="text-[10px] font-mono text-cyan-400/80 font-bold">
                              #0{index + 1} • {serv.iconName}
                            </span>
                            <h4 className="font-bold text-base text-white group-hover:text-cyan-400 transition-colors">
                              {serv.title}
                            </h4>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleOpenEditService(serv)}
                            className="p-2 rounded-xl bg-white/5 hover:bg-theme/20 hover:text-theme border border-white/5 hover:border-theme/40 text-white/60 transition-all"
                            title="Edit Layanan"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteConfirm({
                                type: "service",
                                id: serv.id,
                                title: serv.title,
                              })
                            }
                            className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 hover:text-red-400 border border-white/5 hover:border-red-500/40 text-white/40 transition-all"
                            title="Hapus Layanan"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Slug & Short Description */}
                      <div className="mb-3">
                        <span className="text-[11px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded">
                          slug: /{serv.slug}
                        </span>
                        <p className="text-xs text-white/70 mt-2 leading-relaxed">
                          {serv.shortDesc}
                        </p>
                      </div>

                      {/* Deliverables List */}
                      {serv.deliverables && serv.deliverables.length > 0 && (
                        <div className="pt-3 border-t border-white/5">
                          <span className="text-[10px] uppercase font-mono tracking-wider text-white/40 block mb-2 font-semibold">
                            Core Deliverables
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {serv.deliverables.map((del, dIdx) => (
                              <span
                                key={dIdx}
                                className="text-[11px] bg-white/[0.03] border border-white/5 px-2.5 py-1 rounded-lg text-white/80 flex items-center gap-1.5 font-medium"
                              >
                                <Check className="w-3 h-3 text-cyan-400 shrink-0" />
                                <span>{del}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[11px] text-white/30 font-mono">ID: {serv.id}</span>
                      <button
                        type="button"
                        onClick={() => handleOpenEditService(serv)}
                        className="text-xs text-theme hover:underline flex items-center gap-1 font-semibold"
                      >
                        <span>Edit Detail</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 5: PORTFOLIO PROJECTS */}
          {/* ==================================================== */}
          {activeTab === "projects" && (
            <div className="space-y-6 animate-fadeIn">
              {/* Header with Title & Add Button */}
              <div className="bg-[#0c0c10] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-white">Portfolio Projects</h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold">
                      {data.projects.length} Proyek
                    </span>
                  </div>
                  <p className="text-xs text-white/60">
                    Kelola daftar proyek unggulan, tautan demo/repository, thumbnail, serta tag teknologi.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenAddProject}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-theme to-orange-600 hover:brightness-110 active:scale-95 text-white font-bold text-xs shadow-lg shadow-theme/25 flex items-center gap-2 transition-all shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Proyek</span>
                </button>
              </div>

              {/* Search & Category Filter Toolbar */}
              <div className="bg-[#0c0c10] border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between shadow-lg">
                {/* Search Input */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="Cari proyek (judul, klien, kategori, tag)..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme placeholder:text-white/30"
                  />
                  {projectSearch && (
                    <button
                      onClick={() => setProjectSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Category Pills Filter */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                  <button
                    onClick={() => setProjectCategoryFilter("all")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      projectCategoryFilter === "all"
                        ? "bg-theme text-white shadow-sm"
                        : "bg-white/5 text-white/60 hover:text-white border border-white/5"
                    }`}
                  >
                    Semua ({data.projects.length})
                  </button>
                  {uniqueProjectCategories.map((cat) => {
                    const count = data.projects.filter((p) => p.category === cat).length;
                    return (
                      <button
                        key={cat}
                        onClick={() => setProjectCategoryFilter(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                          projectCategoryFilter === cat
                            ? "bg-theme text-white shadow-sm"
                            : "bg-white/5 text-white/60 hover:text-white border border-white/5"
                        }`}
                      >
                        {cat} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Projects Grid */}
              {filteredProjects.length === 0 ? (
                <div className="bg-[#0c0c10] border border-white/10 rounded-2xl p-12 text-center space-y-3">
                  <FolderGit2 className="w-10 h-10 text-white/20 mx-auto" />
                  <p className="text-white/60 text-sm">Tidak ada proyek yang sesuai dengan filter.</p>
                  <button
                    onClick={() => {
                      setProjectSearch("");
                      setProjectCategoryFilter("all");
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-white/80 font-medium"
                  >
                    Reset Filter
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-2xl bg-[#0c0c10] border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between overflow-hidden group shadow-lg"
                    >
                      <div>
                        {/* Thumbnail Image Banner with Badges */}
                        <div className="relative aspect-video w-full bg-black overflow-hidden">
                          <Image
                            src={proj.image || "/img/project/1.png"}
                            alt={proj.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-transparent to-black/60 pointer-events-none" />

                          {/* Top Badges */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                            <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-amber-400 border border-amber-500/30">
                              {proj.category}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {proj.featured && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-theme text-white shadow-md shadow-theme/30">
                                  Featured
                                </span>
                              )}
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-black/70 backdrop-blur-md text-white/80 border border-white/10">
                                {proj.year}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Project Info */}
                        <div className="p-5 space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="text-[11px] font-medium text-white/50 flex items-center gap-1">
                                <Building2 className="w-3.5 h-3.5 text-theme shrink-0" />
                                {proj.client || "Self Project"}
                              </span>
                              <h4 className="font-bold text-base text-white group-hover:text-amber-400 transition-colors mt-0.5">
                                {proj.title}
                              </h4>
                            </div>

                            {/* Actions on Top Right */}
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleOpenEditProject(proj)}
                                className="p-2 rounded-xl bg-white/5 hover:bg-theme/20 hover:text-theme border border-white/5 hover:border-theme/40 text-white/60 transition-all"
                                title="Edit Proyek"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setDeleteConfirm({
                                    type: "project",
                                    id: proj.id,
                                    title: proj.title,
                                  })
                                }
                                className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 hover:text-red-400 border border-white/5 hover:border-red-500/40 text-white/40 transition-all"
                                title="Hapus Proyek"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <p className="text-xs text-white/65 line-clamp-2 leading-relaxed">
                            {proj.description}
                          </p>

                          {/* Tags Pills */}
                          {proj.tags && proj.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {proj.tags.map((tag, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] text-white/70 border border-white/5"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Footer with Demo Links & Quick Edit */}
                      <div className="px-5 py-3 border-t border-white/5 bg-black/20 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {proj.demoUrl && (
                            <a
                              href={proj.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-white/60 hover:text-theme flex items-center gap-1 transition-colors"
                              title="Live Demo"
                            >
                              <Globe className="w-3.5 h-3.5" />
                              <span>Live</span>
                            </a>
                          )}
                          {proj.githubUrl && (
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-white/60 hover:text-white flex items-center gap-1 transition-colors"
                              title="GitHub Repository"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>Code</span>
                            </a>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleOpenEditProject(proj)}
                          className="text-xs text-theme hover:underline flex items-center gap-1 font-semibold"
                        >
                          <span>Edit Data Proyek</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 6: EXPERIENCE & EDUCATION */}
          {/* ==================================================== */}
          {activeTab === "experience" && (
            <div className="space-y-6 animate-fadeIn">
              {/* Header with Title & Add Button */}
              <div className="bg-[#0c0c10] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-white">Experience &amp; Education</h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 font-bold">
                      {data.experiences.length} Riwayat
                    </span>
                  </div>
                  <p className="text-xs text-white/60">
                    Daftar riwayat pekerjaan, kepemimpinan IT, dan latar belakang pendidikan formal.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenAddExperience}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-theme to-orange-600 hover:brightness-110 active:scale-95 text-white font-bold text-xs shadow-lg shadow-theme/25 flex items-center gap-2 transition-all shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Riwayat</span>
                </button>
              </div>

              {/* Type Filter Buttons */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {[
                  { id: "all", label: "Semua Kategori" },
                  { id: "work", label: "Pekerjaan (Work)" },
                  { id: "education", label: "Pendidikan (Education)" },
                  { id: "organization", label: "Organisasi (Organization)" },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setExperienceTypeFilter(f.id as any)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      experienceTypeFilter === f.id
                        ? "bg-theme text-white shadow-sm"
                        : "bg-[#0c0c10] border border-white/10 text-white/65 hover:text-white"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Experience Cards List */}
              <div className="space-y-4">
                {filteredExperiences.map((exp) => {
                  const isWork = exp.type === "work";
                  const isEdu = exp.type === "education";
                  return (
                    <div
                      key={exp.id}
                      className="p-6 rounded-2xl bg-[#0c0c10] border border-white/10 hover:border-purple-500/30 transition-all flex flex-col justify-between group shadow-lg space-y-4"
                    >
                      {/* Top Row: Type Pill + Period + Action Buttons */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg border ${
                              isWork
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                                : isEdu
                                ? "bg-blue-500/10 text-blue-400 border-blue-500/30"
                                : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                            }`}
                          >
                            {exp.type}
                          </span>
                          <span className="text-xs font-mono text-white/50 bg-white/5 px-2.5 py-0.5 rounded-md">
                            {exp.period}
                          </span>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleOpenEditExperience(exp)}
                            className="p-2 rounded-xl bg-white/5 hover:bg-theme/20 hover:text-theme border border-white/5 hover:border-theme/40 text-white/60 transition-all"
                            title="Edit Riwayat"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteConfirm({
                                type: "experience",
                                id: exp.id,
                                title: `${exp.role} di ${exp.company}`,
                              })
                            }
                            className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 hover:text-red-400 border border-white/5 hover:border-red-500/40 text-white/40 transition-all"
                            title="Hapus Riwayat"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Role & Company */}
                      <div>
                        <h4 className="font-bold text-base text-white group-hover:text-purple-400 transition-colors">
                          {exp.role}
                        </h4>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-white/60 mt-1">
                          <span className="font-semibold text-theme flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5" />
                            {exp.company}
                          </span>
                          {exp.location && (
                            <span className="flex items-center gap-1 text-white/40">
                              <MapPin className="w-3.5 h-3.5" />
                              {exp.location}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Description Bullet Points */}
                      {exp.description && exp.description.length > 0 && (
                        <div className="pt-2 border-t border-white/5 space-y-1.5">
                          {exp.description.map((desc, dIdx) => (
                            <div key={dIdx} className="flex items-start gap-2 text-xs text-white/70">
                              <span className="w-1.5 h-1.5 rounded-full bg-theme shrink-0 mt-1.5" />
                              <span className="leading-relaxed">{desc}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 7: SEO & SEARCH OPTIMIZER */}
          {/* ==================================================== */}
          {activeTab === "seo" && (
            <div className="space-y-6 animate-fadeIn">
              {/* 1. Header Banner & Health Score */}
              <div className="bg-[#0c0c10] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                  <div className="flex items-center gap-2 text-theme font-bold text-xs uppercase tracking-wider mb-2">
                    <Globe className="w-4 h-4" />
                    <span>Search Engine Optimization &amp; Web Visibility</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    SEO &amp; Search Optimizer Studio
                  </h2>
                  <p className="text-xs sm:text-sm text-white/60 mt-1 leading-relaxed">
                    Optimalkan metadata, kartu share media sosial, Schema.org Google Rich Snippet, serta integrasi Google Search Console agar portfolio dan identitas profesional Anda mudah dan cepat ditemukan di pencarian online.
                  </p>
                </div>

                {/* SEO Health Score Badge */}
                <div className="relative z-10 shrink-0 p-5 rounded-2xl bg-[#121218] border border-white/10 flex items-center gap-5">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-white/10"
                        strokeWidth="3.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className={
                          seoScore >= 80
                            ? "text-emerald-400"
                            : seoScore >= 60
                            ? "text-amber-400"
                            : "text-red-400"
                        }
                        strokeDasharray={`${seoScore}, 100`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <span className="absolute font-extrabold text-lg text-white font-mono">{seoScore}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                      SEO Readiness Score
                    </span>
                    <span
                      className={`text-sm font-bold ${
                        seoScore >= 80
                          ? "text-emerald-400"
                          : seoScore >= 60
                          ? "text-amber-400"
                          : "text-red-400"
                      }`}
                    >
                      {seoScore >= 85 ? "Optimal & Siap Indeks" : seoScore >= 60 ? "Cukup Baik" : "Perlu Optimasi"}
                    </span>
                    <span className="text-[11px] text-white/50">Google &amp; Social Snippet Ready</span>
                  </div>
                </div>
              </div>

              {/* 2. Visual Live Simulators (Google SERP & Social Share Preview) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* A. Google SERP Simulator */}
                <div className="p-6 rounded-2xl bg-[#0c0c10] border border-white/10 flex flex-col justify-between shadow-xl">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                      <div className="flex items-center gap-2">
                        <Search className="w-4 h-4 text-cyan-400" />
                        <span className="text-xs font-bold text-white uppercase tracking-wider">
                          Google Search Result Preview
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded">
                        Desktop / Mobile SERP
                      </span>
                    </div>

                    {/* Google Result Card */}
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 font-sans space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-white/60">
                        <div className="w-5 h-5 rounded-full bg-theme/20 border border-theme/40 flex items-center justify-center p-0.5 shrink-0">
                          <Image
                            src="/logos/logo-rizz-white.png"
                            alt="Icon"
                            width={12}
                            height={12}
                            className="object-contain"
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-white/80 text-[11px] font-medium leading-none">
                            {currentSeo.siteName || "RIZZ Portfolio Studio"}
                          </span>
                          <span className="text-white/40 text-[10px] truncate leading-tight font-mono">
                            {currentSeo.canonicalUrl || "https://rizzportfolio.com"}
                          </span>
                        </div>
                      </div>

                      <h4 className="text-base font-semibold text-blue-400 hover:underline cursor-pointer leading-snug pt-1">
                        {currentSeo.metaTitle ||
                          `${data.profile.name} (${data.profile.brandName}) — ${data.profile.role}`}
                      </h4>

                      <p className="text-xs text-white/65 line-clamp-2 leading-relaxed">
                        {currentSeo.metaDescription || data.profile.shortBio || data.profile.bio}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/40 font-mono">
                    <span>Title: {currentSeo.metaTitle?.length || 0}/60 karakter</span>
                    <span>Desc: {currentSeo.metaDescription?.length || 0}/160 karakter</span>
                  </div>
                </div>

                {/* B. Social Share Preview (WhatsApp / LinkedIn / Twitter Card) */}
                <div className="p-6 rounded-2xl bg-[#0c0c10] border border-white/10 flex flex-col justify-between shadow-xl">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                      <div className="flex items-center gap-2">
                        <Share2 className="w-4 h-4 text-amber-400" />
                        <span className="text-xs font-bold text-white uppercase tracking-wider">
                          Social Media Card Preview
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded">
                        WhatsApp / LinkedIn / Twitter
                      </span>
                    </div>

                    {/* Social Card Box */}
                    <div className="rounded-xl overflow-hidden bg-black/40 border border-white/10">
                      <div className="relative aspect-[1.91/1] w-full bg-gradient-to-br from-theme/20 via-black to-[#0d0d12] flex items-center justify-center p-4">
                        <Image
                          src={currentSeo.ogImage || "/logos/logo-rizz.png"}
                          alt="OG Preview"
                          fill
                          className="object-contain p-6"
                          style={{ mixBlendMode: "screen" }}
                        />
                        <div className="absolute bottom-2 left-3 text-[10px] font-mono bg-black/80 backdrop-blur-md px-2 py-0.5 rounded text-white/70">
                          1200 x 630 px
                        </div>
                      </div>

                      <div className="p-3 bg-white/[0.02] border-t border-white/5 space-y-1">
                        <span className="text-[10px] font-mono uppercase text-theme tracking-wider block">
                          {(() => {
                            try {
                              return new URL(currentSeo.canonicalUrl || "https://rizzportfolio.com").hostname.toUpperCase();
                            } catch {
                              return "RIZZPORTFOLIO.COM";
                            }
                          })()}
                        </span>
                        <h5 className="text-xs font-bold text-white truncate">
                          {currentSeo.metaTitle || `${data.profile.name} — Portfolio`}
                        </h5>
                        <p className="text-[11px] text-white/55 line-clamp-2 leading-relaxed">
                          {currentSeo.metaDescription || data.profile.shortBio}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/40 font-mono">
                    <span>OpenGraph Type: website</span>
                    <span>Twitter: summary_large_image</span>
                  </div>
                </div>
              </div>

              {/* 3. Editable SEO Form Fields */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#0c0c10] border border-white/10 shadow-xl space-y-5">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="text-lg font-bold text-white">Metadata &amp; Search Engine Indexing Settings</h3>
                  <p className="text-xs text-white/60">
                    Ubah judul halaman, ringkasan deskripsi pencarian, canonical URL, dan kode verifikasi Google Search Console.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Meta Title */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs text-white/80 font-medium">
                        Meta Title (Judul di Google Search &amp; Tab Browser) *
                      </label>
                      <span
                        className={`text-[11px] font-mono ${
                          (currentSeo.metaTitle?.length || 0) >= 35 && (currentSeo.metaTitle?.length || 0) <= 65
                            ? "text-emerald-400"
                            : "text-amber-400"
                        }`}
                      >
                        {currentSeo.metaTitle?.length || 0} / 60 karakter ideal
                      </span>
                    </div>
                    <input
                      type="text"
                      value={currentSeo.metaTitle || ""}
                      onChange={(e) =>
                        setData({
                          ...data,
                          seo: {
                            ...currentSeo,
                            metaTitle: e.target.value,
                          },
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs sm:text-sm outline-none focus:border-theme"
                    />
                  </div>

                  {/* Meta Description */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs text-white/80 font-medium">
                        Meta Description (Snippet Penjelasan di Google &amp; Media Sosial) *
                      </label>
                      <span
                        className={`text-[11px] font-mono ${
                          (currentSeo.metaDescription?.length || 0) >= 110 &&
                          (currentSeo.metaDescription?.length || 0) <= 165
                            ? "text-emerald-400"
                            : "text-amber-400"
                        }`}
                      >
                        {currentSeo.metaDescription?.length || 0} / 160 karakter ideal
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      value={currentSeo.metaDescription || ""}
                      onChange={(e) =>
                        setData({
                          ...data,
                          seo: {
                            ...currentSeo,
                            metaDescription: e.target.value,
                          },
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs sm:text-sm outline-none focus:border-theme resize-none"
                    />
                  </div>

                  {/* Canonical URL & Site Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-white/80 block mb-1 font-medium">Canonical Website URL</label>
                      <input
                        type="text"
                        value={currentSeo.canonicalUrl || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            seo: {
                              ...currentSeo,
                              canonicalUrl: e.target.value,
                            },
                          })
                        }
                        placeholder="https://rizzportfolio.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs font-mono outline-none focus:border-theme"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-white/80 block mb-1 font-medium">Site Brand Name</label>
                      <input
                        type="text"
                        value={currentSeo.siteName || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            seo: {
                              ...currentSeo,
                              siteName: e.target.value,
                            },
                          })
                        }
                        placeholder="RIZZ Portfolio Studio"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-white/80 block mb-1 font-medium">Social Share Image (OG Image)</label>
                      <input
                        type="text"
                        value={currentSeo.ogImage || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            seo: {
                              ...currentSeo,
                              ogImage: e.target.value,
                            },
                          })
                        }
                        placeholder="/logos/logo-rizz.png"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs font-mono outline-none focus:border-theme"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-white/80 block mb-1 font-medium">
                        Google Site Verification Token
                      </label>
                      <input
                        type="text"
                        value={currentSeo.googleSiteVerification || ""}
                        onChange={(e) =>
                          setData({
                            ...data,
                            seo: {
                              ...currentSeo,
                              googleSiteVerification: e.target.value,
                            },
                          })
                        }
                        placeholder="Token dari Google Search Console..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs font-mono outline-none focus:border-theme"
                      />
                    </div>
                  </div>

                  {/* Targeted Keywords Manager */}
                  <div className="pt-2">
                    <label className="text-xs text-white/80 block mb-2 font-medium">
                      Targeted SEO Keywords ({currentSeo.keywords?.length || 0} Kata Kunci Terdaftar)
                    </label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {(currentSeo.keywords || []).map((kw, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-dark-4 border border-white/10 text-xs text-white/90"
                        >
                          <span>{kw}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveKeyword(kw)}
                            className="text-white/40 hover:text-red-400 transition-colors p-0.5"
                            title="Hapus kata kunci"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 max-w-md">
                      <input
                        type="text"
                        value={newKeywordInput}
                        onChange={(e) => setNewKeywordInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddKeyword();
                          }
                        }}
                        placeholder="Tambah keyword baru (tekan Enter)..."
                        className="flex-1 px-3.5 py-2 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme"
                      />
                      <button
                        type="button"
                        onClick={handleAddKeyword}
                        className="px-3.5 py-2 rounded-xl bg-theme/20 border border-theme/40 text-theme hover:bg-theme hover:text-white text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Tambah</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={handleSaveData}
                    disabled={saving}
                    className="btn-1 !py-2.5 !px-6 text-xs font-bold cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Konfigurasi SEO</span>
                  </button>
                </div>
              </div>

              {/* 4. Instant Online Discovery Checklist & Webmaster Tools Links */}
              <div className="p-6 rounded-2xl bg-[#0c0c10] border border-white/10 shadow-xl space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-theme" />
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                    Fast Online Indexing Action Steps
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <a
                    href="https://search.google.com/search-console"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-theme/40 transition-all flex items-start gap-3 group"
                  >
                    <Globe className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-white group-hover:text-theme transition-colors block">
                        Google Search Console
                      </span>
                      <span className="text-[11px] text-white/50 block mt-0.5">
                        Submit /sitemap.xml untuk pengindeksan instan Google.
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://search.google.com/test/rich-results"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/40 transition-all flex items-start gap-3 group"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors block">
                        Google Rich Results Test
                      </span>
                      <span className="text-[11px] text-white/50 block mt-0.5">
                        Uji validitas JSON-LD Schema Person &amp; Portfolio.
                      </span>
                    </div>
                  </a>

                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-amber-500/40 transition-all flex items-start gap-3 group"
                  >
                    <ExternalLink className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors block">
                        Buka Live Sitemap XML
                      </span>
                      <span className="text-[11px] text-white/50 block mt-0.5">
                        Lihat file sitemap otomatis yang digenerate Next.js.
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================== */}
          {/* TAB 8: MESSAGES & INQUIRIES */}
          {/* ==================================================== */}
          {activeTab === "messages" && (
            <div className="space-y-6 animate-fadeIn bg-[#0c0c10] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-bold text-white">Inquiries &amp; Contact Messages</h3>
                <p className="text-xs text-white/60">
                  Daftar pesan dan permintaan proyek yang dikirimkan melalui form kontak website.
                </p>
              </div>

              {messages.length === 0 ? (
                <div className="text-center py-12 text-white/40 text-sm">
                  Belum ada pesan masuk dari pengunjung.
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        msg.read
                          ? "bg-dark-4 border-white/5 opacity-80"
                          : "bg-dark-3 border-theme/40 shadow-lg"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-sm">{msg.name}</span>
                            <span className="text-xs text-theme font-mono">({msg.email})</span>
                          </div>
                          <span className="text-xs text-white/50 block mt-0.5">
                            {new Date(msg.createdAt).toLocaleString("id-ID")}
                          </span>
                        </div>

                        {!msg.read && (
                          <button
                            onClick={async () => {
                              await fetch("/api/contact", {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ id: msg.id }),
                              });
                              setMessages(
                                messages.map((m) =>
                                  m.id === msg.id ? { ...m, read: true } : m
                                )
                              );
                            }}
                            className="text-[11px] text-theme hover:underline font-mono"
                          >
                            Tandai Sudah Dibaca
                          </button>
                        )}
                      </div>

                      <div className="mt-3 pt-3 border-t border-white/5">
                        <span className="text-xs font-semibold text-white/90 block mb-1">
                          Subjek: {msg.subject}
                        </span>
                        <p className="text-xs text-white/70 whitespace-pre-wrap leading-relaxed">
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* ==================================================== */}
      {/* 3. MODAL DIALOGS (PROJECT, SERVICE, EXPERIENCE, DELETE) */}
      {/* ==================================================== */}

      {/* MODAL 1: PROJECT MODAL */}
      {projectModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn"
          onClick={() => setProjectModalOpen(false)}
        >
          <div
            className="bg-[#0e0e14] border border-white/10 rounded-2xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-5 h-5 text-theme" />
                <h3 className="text-lg font-bold text-white">
                  {editingProjectId ? "Edit Data Proyek" : "Tambah Proyek Baru"}
                </h3>
              </div>
              <button
                onClick={() => setProjectModalOpen(false)}
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveProjectModal} className="overflow-y-auto flex-1 py-4 space-y-4 pr-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/70 block mb-1 font-medium">Judul Proyek *</label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    placeholder="Contoh: BPTD Kelas II Jatim Portal"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1 font-medium">Kategori Proyek</label>
                  <input
                    type="text"
                    value={projectForm.category}
                    onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                    placeholder="Full Stack Web & IT / Brand Identity / Media"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1 font-medium">Klien / Lembaga</label>
                  <input
                    type="text"
                    value={projectForm.client}
                    onChange={(e) => setProjectForm({ ...projectForm, client: e.target.value })}
                    placeholder="Contoh: Kemenhub / BPTD / Holding Co"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1 font-medium">Tahun</label>
                  <input
                    type="text"
                    value={projectForm.year}
                    onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                    placeholder="2026"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme"
                  />
                </div>
              </div>

              {/* Image Picker & Direct Upload */}
              <div>
                <label className="text-xs text-white/70 block mb-1.5 font-medium">
                  Thumbnail Gambar Proyek
                </label>

                {/* Preview Box & Upload Button */}
                <div className="flex flex-col sm:flex-row gap-3 mb-3 items-start sm:items-center p-3 rounded-xl bg-dark-4/70 border border-white/10">
                  <div className="relative w-28 h-20 rounded-lg overflow-hidden border border-white/20 shrink-0 bg-dark-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={projectForm.image || "/img/project/1.png"}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = "/img/project/1.png";
                      }}
                    />
                  </div>

                  <div className="flex-1 space-y-2 w-full">
                    <div className="flex items-center gap-2 flex-wrap">
                      <label className="px-3.5 py-2 rounded-xl bg-theme/20 hover:bg-theme/30 border border-theme/40 text-theme text-xs font-semibold cursor-pointer transition-all flex items-center gap-2">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploadingImage ? "Mengunggah..." : "Upload Gambar dari Komputer"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleImageFileUpload}
                          disabled={uploadingImage}
                        />
                      </label>
                      {uploadingImage && (
                        <span className="w-4 h-4 rounded-full border-2 border-theme border-t-transparent animate-spin" />
                      )}
                    </div>

                    {uploadError && (
                      <p className="text-[11px] text-red-400 font-medium">{uploadError}</p>
                    )}

                    <input
                      type="text"
                      value={projectForm.image}
                      onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                      placeholder="/img/project/1.png atau /uploads/... atau URL eksternal"
                      className="w-full px-3 py-1.5 rounded-lg bg-dark-5 border border-white/10 text-white text-xs outline-none focus:border-theme font-mono"
                    />
                  </div>
                </div>

                {/* Preset image selector */}
                <div className="space-y-1">
                  <span className="text-[11px] text-white/40 block">Atau pilih dari preset aset bawaan:</span>
                  <div className="grid grid-cols-6 gap-2">
                    {PROJECT_PRESET_IMAGES.map((img) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setProjectForm({ ...projectForm, image: img })}
                        className={`relative aspect-video rounded-lg overflow-hidden border transition-all ${
                          projectForm.image === img
                            ? "border-theme ring-2 ring-theme/40"
                            : "border-white/10 hover:border-white/30 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <Image src={img} alt="Preset" fill className="object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/70 block mb-1 font-medium">Live Demo URL</label>
                  <input
                    type="text"
                    value={projectForm.demoUrl || ""}
                    onChange={(e) => setProjectForm({ ...projectForm, demoUrl: e.target.value })}
                    placeholder="https://example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1 font-medium">GitHub Repository URL</label>
                  <input
                    type="text"
                    value={projectForm.githubUrl || ""}
                    onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                <input
                  type="checkbox"
                  id="featuredToggle"
                  checked={projectForm.featured}
                  onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                  className="w-4 h-4 rounded text-theme accent-theme cursor-pointer"
                />
                <label htmlFor="featuredToggle" className="text-xs text-white/80 cursor-pointer font-medium">
                  Tampilkan sebagai Proyek Unggulan (Featured Project)
                </label>
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1 font-medium">Deskripsi Proyek</label>
                <textarea
                  rows={3}
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  placeholder="Jelaskan tantangan, solusi yang dibangun, serta dampak sistem..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme resize-none"
                />
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1 font-medium">
                  Tags Teknologi (Pisahkan dengan koma)
                </label>
                <input
                  type="text"
                  value={projectForm.tags.join(", ")}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
                    })
                  }
                  placeholder="Next.js, Tailwind CSS, TypeScript, PostgreSQL"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-theme font-mono"
                />
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setProjectModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 text-xs font-semibold transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-theme to-orange-600 hover:brightness-110 active:scale-95 text-white text-xs font-bold shadow-lg shadow-theme/30 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Proyek</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: SERVICE MODAL */}
      {serviceModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn"
          onClick={() => setServiceModalOpen(false)}
        >
          <div
            className="bg-[#0e0e14] border border-white/10 rounded-2xl max-w-xl w-full p-5 sm:p-6 shadow-2xl my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white">
                  {editingServiceId ? "Edit Layanan" : "Tambah Layanan Baru"}
                </h3>
              </div>
              <button
                onClick={() => setServiceModalOpen(false)}
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveServiceModal} className="overflow-y-auto flex-1 py-4 space-y-4 pr-1">
              <div>
                <label className="text-xs text-white/70 block mb-1 font-medium">Judul Layanan *</label>
                <input
                  type="text"
                  required
                  value={serviceForm.title}
                  onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                  placeholder="Contoh: IT Infrastructure & System Administration"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1 font-medium">
                  Slug URL (Otomatis dibuat jika kosong)
                </label>
                <input
                  type="text"
                  value={serviceForm.slug}
                  onChange={(e) => setServiceForm({ ...serviceForm, slug: e.target.value })}
                  placeholder="it-system-infrastructure"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-cyan-400 font-mono"
                />
              </div>

              {/* Icon Picker */}
              <div>
                <label className="text-xs text-white/70 block mb-1.5 font-medium">Pilih Ikon Layanan</label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {SERVICE_ICON_OPTIONS.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setServiceForm({ ...serviceForm, iconName: icon })}
                      className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                        serviceForm.iconName?.toLowerCase() === icon.toLowerCase()
                          ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 ring-1 ring-cyan-400"
                          : "bg-white/[0.02] border-white/10 text-white/60 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {renderServiceIcon(icon, "w-5 h-5")}
                      <span className="text-[10px] font-mono">{icon}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1 font-medium">Deskripsi Singkat</label>
                <input
                  type="text"
                  value={serviceForm.shortDesc}
                  onChange={(e) => setServiceForm({ ...serviceForm, shortDesc: e.target.value })}
                  placeholder="Ringkasan 1 kalimat cakupan kapabilitas layanan..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1 font-medium">Deskripsi Lengkap</label>
                <textarea
                  rows={3}
                  value={serviceForm.description}
                  onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                  placeholder="Detail lengkap mengenai solusi yang diberikan..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-cyan-400 resize-none"
                />
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1 font-medium">
                  Deliverables (1 Baris per Item)
                </label>
                <textarea
                  rows={4}
                  value={serviceDeliverablesInput}
                  onChange={(e) => setServiceDeliverablesInput(e.target.value)}
                  placeholder="Network & Server Configuration&#10;Computer Lab Management&#10;Hardware & Software Troubleshooting"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-cyan-400 font-mono resize-none"
                />
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setServiceModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 text-xs font-semibold transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 active:scale-95 text-white text-xs font-bold shadow-lg shadow-cyan-600/30 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Layanan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: EXPERIENCE MODAL */}
      {experienceModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn"
          onClick={() => setExperienceModalOpen(false)}
        >
          <div
            className="bg-[#0e0e14] border border-white/10 rounded-2xl max-w-xl w-full p-5 sm:p-6 shadow-2xl my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-bold text-white">
                  {editingExperienceId ? "Edit Riwayat" : "Tambah Riwayat Baru"}
                </h3>
              </div>
              <button
                onClick={() => setExperienceModalOpen(false)}
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveExperienceModal} className="overflow-y-auto flex-1 py-4 space-y-4 pr-1">
              <div>
                <label className="text-xs text-white/70 block mb-1.5 font-medium">Tipe Riwayat</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "work", label: "Pekerjaan (Work)" },
                    { id: "education", label: "Pendidikan (Education)" },
                    { id: "organization", label: "Organisasi (Org)" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setExperienceForm({ ...experienceForm, type: t.id as any })}
                      className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                        experienceForm.type === t.id
                          ? "bg-purple-600 text-white border-purple-400 shadow-md shadow-purple-600/30"
                          : "bg-white/[0.03] border-white/10 text-white/60 hover:text-white"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/70 block mb-1 font-medium">
                    Posisi / Jabatan / Gelar *
                  </label>
                  <input
                    type="text"
                    required
                    value={experienceForm.role}
                    onChange={(e) => setExperienceForm({ ...experienceForm, role: e.target.value })}
                    placeholder="Contoh: IT Staff & Computer Lab Administrator"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1 font-medium">
                    Institusi / Lembaga / Perusahaan *
                  </label>
                  <input
                    type="text"
                    required
                    value={experienceForm.company}
                    onChange={(e) => setExperienceForm({ ...experienceForm, company: e.target.value })}
                    placeholder="Contoh: SMA Negeri 1 Gempol / UMSIDA"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1 font-medium">Periode Waktu</label>
                  <input
                    type="text"
                    value={experienceForm.period}
                    onChange={(e) => setExperienceForm({ ...experienceForm, period: e.target.value })}
                    placeholder="2024 - Sekarang"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/70 block mb-1 font-medium">Lokasi</label>
                  <input
                    type="text"
                    value={experienceForm.location}
                    onChange={(e) => setExperienceForm({ ...experienceForm, location: e.target.value })}
                    placeholder="Jawa Timur, Indonesia"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-white/70 block mb-1 font-medium">
                  Poin Capaian &amp; Tanggung Jawab (1 Baris per Poin)
                </label>
                <textarea
                  rows={5}
                  value={experienceDescInput}
                  onChange={(e) => setExperienceDescInput(e.target.value)}
                  placeholder="Mengelola infrastruktur laboratorium komputer...&#10;Melakukan instalasi dan konfigurasi sistem operasi...&#10;Membangun sistem informasi pendukung..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-dark-4 border border-white/10 text-white text-xs outline-none focus:border-purple-400 resize-none"
                />
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setExperienceModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 text-xs font-semibold transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 active:scale-95 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Riwayat</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: DELETE CONFIRMATION DIALOG */}
      {deleteConfirm && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setDeleteConfirm(null)}
        >
          <div
            className="bg-[#0f0e13] border border-red-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl text-center space-y-4 animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">Hapus Data Ini?</h3>
              <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
                Anda akan menghapus{" "}
                <span className="font-semibold text-white">"{deleteConfirm.title}"</span> dari daftar{" "}
                {deleteConfirm.type === "project"
                  ? "proyek"
                  : deleteConfirm.type === "service"
                  ? "layanan"
                  : "riwayat"}
                .
              </p>
              <p className="text-[11px] text-amber-400/80 mt-2 bg-amber-500/10 border border-amber-500/20 p-2 rounded-xl">
                Catatan: Klik tombol <strong>"Simpan Perubahan"</strong> di pojok kanan atas setelah menghapus untuk menyimpan permanen ke server.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 text-xs font-semibold transition-all flex-1"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-600/30 transition-all flex-1 flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Ya, Hapus Data</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
