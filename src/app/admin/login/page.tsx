"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiEye, FiEyeOff, FiUser, FiLock, FiShield } from "react-icons/fi";
import { adminApi, setAdminToken, getAdminToken } from "@/lib/adminApi";

const floatingOrbs = [
  { size: 300, top: "-10%", left: "-8%", delay: 0, duration: 8 },
  { size: 200, top: "60%", left: "-5%", delay: 2, duration: 10 },
  { size: 150, top: "20%", right: "-4%", delay: 1, duration: 7 },
  { size: 100, top: "75%", right: "5%", delay: 3, duration: 9 },
  { size: 80, top: "45%", left: "40%", delay: 1.5, duration: 11 },
];

export default function AdminLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (getAdminToken()) router.replace("/admin");
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await adminApi.post("auth/login", { identifier, password });
      if (!data.jwt) throw new Error("No token received");
      setAdminToken(data.jwt, data.user);
      router.push("/admin");
    } catch (err: any) {
      setError(err.response?.data?.message || "Login gagal. Periksa kredensial Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex overflow-hidden bg-[#0f0505]">

      {/* ── Background image ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bg-footer.jpg"
          alt=""
          fill
          className="object-cover opacity-10"
          priority
        />
      </div>

      {/* ── Floating orbs ── */}
      {floatingOrbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gradient-to-br from-red-600/30 to-red-900/10 blur-3xl pointer-events-none"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: (orb as any).left,
            right: (orb as any).right,
          }}
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* ── Left branding panel ── */}
      <div className="relative z-10 hidden lg:flex lg:w-[55%] flex-col items-center justify-center px-16 py-12">

        {/* Decorative ring */}
        <motion.div
          className="absolute w-[520px] h-[520px] rounded-full border border-white/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-[380px] h-[380px] rounded-full border border-red-500/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center gap-8"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="w-36 h-36 relative drop-shadow-2xl">
              <Image
                src="/images/apdesi-logo.webp"
                alt="APDESI Merah Putih"
                fill
                className="object-contain"
              />
            </div>
            {/* Glow behind logo */}
            <div className="absolute inset-0 blur-2xl bg-red-600/40 rounded-full -z-10 scale-110" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-center"
          >
            <h1 className="text-3xl font-bold text-white tracking-wide leading-tight">
              APDESI Merah Putih
            </h1>
            <p className="text-red-300/80 text-sm mt-2 tracking-widest uppercase">
              Asosiasi Pemerintahan Desa Seluruh Indonesia
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="max-w-sm text-center"
          >
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-red-400 to-transparent mx-auto mb-5" />
            <p className="text-white/60 text-sm leading-relaxed italic">
              &ldquo;Memperkuat Desa, Menggerakkan Perubahan untuk Indonesia yang Lebih Maju&rdquo;
            </p>
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-red-400 to-transparent mx-auto mt-5" />
          </motion.div>

          {/* Stats badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="flex gap-6 mt-2"
          >
            {[
              { value: "74K+", label: "Desa" },
              { value: "34", label: "Provinsi" },
              { value: "1", label: "Indonesia" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="text-xl font-bold text-white">{stat.value}</span>
                <span className="text-xs text-white/50 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ── Right form panel ── */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 flex flex-1 items-center justify-center px-6 py-12 lg:py-0"
      >
        <div className="w-full max-w-md">

          {/* Card */}
          <div className="relative bg-white/[0.06] backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden p-8 lg:p-10">

            {/* Card top glow */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-red-400/60 to-transparent" />

            {/* Mobile logo */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex lg:hidden items-center gap-3 mb-8"
            >
              <div className="relative w-10 h-10">
                <Image src="/images/apdesi-logo.webp" alt="APDESI" fill className="object-contain" />
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-tight">APDESI Merah Putih</p>
                <p className="text-white/40 text-xs">Admin Panel</p>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-8"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-red-800 flex items-center justify-center">
                  <FiShield className="text-white" size={16} />
                </div>
                <span className="text-xs text-red-400/80 uppercase tracking-widest font-semibold">Secure Access</span>
              </div>
              <h2 className="text-2xl font-bold text-white">Selamat Datang</h2>
              <p className="text-white/50 text-sm mt-1">Masuk ke panel manajemen konten</p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email/Username */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
              >
                <label className="block text-xs font-semibold text-white/60 mb-2 uppercase tracking-wider">
                  Email / Username
                </label>
                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                    autoComplete="username"
                    placeholder="admin@apdesi.or.id"
                    className="w-full bg-white/[0.07] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all"
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
              >
                <label className="block text-xs font-semibold text-white/60 mb-2 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="w-full bg-white/[0.07] border border-white/10 rounded-xl pl-10 pr-11 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
              </motion.div>

              {/* Error message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -8, height: 0 }}
                    className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                    <p className="text-sm text-red-400">{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
              >
                <button
                  type="submit"
                  disabled={loading}
                  className="relative w-full overflow-hidden rounded-xl py-3 text-sm font-bold text-white transition-all disabled:opacity-60 group"
                  style={{ background: "linear-gradient(135deg, #D52020 0%, #6F1111 100%)" }}
                >
                  {/* Shimmer effect */}
                  <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />

                  <AnimatePresence mode="wait">
                    {loading ? (
                      <motion.span
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center justify-center gap-2"
                      >
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Memverifikasi...
                      </motion.span>
                    ) : (
                      <motion.span
                        key="login"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        Masuk ke Dashboard
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            </form>

            {/* Footer note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-center text-xs text-white/25 mt-7"
            >
              © 2025 APDESI Merah Putih · Panel Administrasi
            </motion.p>

            {/* Card bottom glow */}
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
