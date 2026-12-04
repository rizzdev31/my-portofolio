"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock, User, ArrowRight, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal login.");
      }

      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Username atau password salah.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark flex flex-col justify-center items-center px-4 relative overflow-hidden selection:bg-theme selection:text-white">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-theme/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-theme/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Decorative Brand Header */}
      <div className="mb-8 text-center flex flex-col items-center">
        <Link href="/" className="flex items-center gap-3 group mb-4">
          <div className="w-14 h-14 rounded-2xl bg-dark-2 border border-theme/40 flex items-center justify-center p-2 group-hover:border-theme transition-all shadow-lg shadow-theme/20">
            <Image
              src="/logos/logo-rizz-white.png"
              alt="Logo Rizz"
              width={48}
              height={48}
              className="object-contain"
              style={{ mixBlendMode: "screen" }}
              priority
            />
          </div>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          RIZZ CMS Portal
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-sm">
          Content Management System untuk Portfolio &amp; Layanan Digital Muhammad Nur Rifqi Baharis
        </p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-dark-2 border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2 text-theme font-semibold text-xs tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>Admin Authentication</span>
          </div>
          <span className="text-[11px] text-white/45 font-mono">Protected</span>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-3 text-red-400 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-xs font-medium text-white/70 block mb-2">
              Username
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-4 border border-white/10 text-white placeholder-white/30 focus:border-theme focus:ring-1 focus:ring-theme outline-none text-sm transition-all"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-white/70">
                Password
              </label>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-4 border border-white/10 text-white placeholder-white/30 focus:border-theme focus:ring-1 focus:ring-theme outline-none text-sm transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-1 justify-center py-3.5 text-sm font-bold shadow-lg shadow-theme/30 disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>Memverifikasi...</span>
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span>Masuk ke Dashboard CMS</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <Link
            href="/"
            className="text-xs text-white/50 hover:text-white transition-colors"
          >
            ← Kembali ke Halaman Utama Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
