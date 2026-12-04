"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { ProfileData } from "@/types/portfolio";

interface ContactSectionProps {
  profile: ProfileData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal mengirim pesan.");
      }

      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-theme font-bold block mb-3">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Mari Berdiskusi &amp; <span className="text-theme">Berkolaborasi</span>
              </h2>
              <p className="mt-4 text-base text-white/70 leading-relaxed">
                Siap membantu kebutuhan pengelolaan sistem IT, pembuatan website kustom, perancangan identitas brand, hingga produksi video &amp; motion graphics.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 p-5 rounded-2xl bg-dark-2 border border-white/10 hover:border-theme/60 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-dark-4 border border-theme/30 flex items-center justify-center text-theme group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-white/50 block">Kirim Email Langsung</span>
                  <span className="text-sm sm:text-base font-semibold text-white group-hover:text-theme transition-colors">
                    {profile.email}
                  </span>
                </div>
              </a>

              <a
                href={`https://wa.me/62${profile.phone.replace(/[^0-9]/g, "").slice(1)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-dark-2 border border-white/10 hover:border-theme/60 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-dark-4 border border-theme/30 flex items-center justify-center text-theme group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-white/50 block">WhatsApp / Kontak Langsung</span>
                  <span className="text-sm sm:text-base font-semibold text-white group-hover:text-theme transition-colors">
                    {profile.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 rounded-2xl bg-dark-2 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-dark-4 border border-theme/30 flex items-center justify-center text-theme shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-white/50 block">Domisili</span>
                  <span className="text-sm sm:text-base font-semibold text-white">
                    {profile.address}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-dark-2 border border-white/10 shadow-2xl relative">
            <h3 className="text-2xl font-bold text-white mb-2">Kirim Pesan Ke Rifqi</h3>
            <p className="text-sm text-white/60 mb-6">
              Pesan Anda akan tersimpan langsung ke CMS Dashboard kami dan segera direspon.
            </p>

            {success && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-400 text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Terima kasih! Pesan Anda telah berhasil terkirim ke CMS.</span>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-white/70 block mb-1.5">
                    Nama Anda *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-3 rounded-xl bg-dark-4 border border-white/10 text-white placeholder-white/30 focus:border-theme focus:ring-1 focus:ring-theme outline-none text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-white/70 block mb-1.5">
                    Alamat Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nama@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-dark-4 border border-white/10 text-white placeholder-white/30 focus:border-theme focus:ring-1 focus:ring-theme outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-white/70 block mb-1.5">
                  Subjek / Topik Proyek
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Contoh: Pembuatan Website / Maintenance IT"
                  className="w-full px-4 py-3 rounded-xl bg-dark-4 border border-white/10 text-white placeholder-white/30 focus:border-theme focus:ring-1 focus:ring-theme outline-none text-sm transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-white/70 block mb-1.5">
                  Detail Pesan / Kebutuhan *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Ceritakan gambaran singkat kebutuhan atau proyek Anda..."
                  className="w-full px-4 py-3 rounded-xl bg-dark-4 border border-white/10 text-white placeholder-white/30 focus:border-theme focus:ring-1 focus:ring-theme outline-none text-sm transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-1 justify-center py-3.5 text-sm font-bold disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Mengirim...</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesan Sekarang</span>
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
