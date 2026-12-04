"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { consumeFlashModal } from "@/lib/flash";
import { ApiError } from "@/types";
import StatusModal, { StatusModalData } from "@/components/StatusModal";

export default function LoginPage() {
  const { login, user, loading } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [statusModal, setStatusModal] = useState<StatusModalData | null>(null);

  useEffect(() => {
    const flash = consumeFlashModal();
    if (flash) {
      setStatusModal(flash);
    }
  }, []);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/posts");
    }
  }, [user, loading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await login(email, password);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message || "Email atau password salah.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-6 sm:py-10">
      <div className="card w-full max-w-md bg-base-100 rounded-2xl shadow-lg border border-base-300/80">
        <div className="card-body p-7 sm:p-9">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-primary text-primary-content flex items-center justify-center font-black text-2xl shadow-sm mb-3">
              P
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Selamat Datang
            </h1>
            <p className="text-base text-base-content/70 mt-1">
              Masuk untuk mengelola dan membaca post
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="alert alert-error rounded-xl text-base mb-5"
            >
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-base font-semibold">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="nama@email.com"
                className="input input-bordered h-12 text-base rounded-xl w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-base font-semibold">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Minimal 8 karakter"
                className="input input-bordered h-12 text-base rounded-xl w-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="btn btn-primary h-12 text-base rounded-xl font-semibold w-full shadow-sm"
                disabled={submitting}
              >
                {submitting ? (
                  <span className="loading loading-spinner loading-sm"></span>
                ) : (
                  "Sign In"
                )}
              </button>
            </div>
          </form>

          <div className="divider text-sm my-6">ATAU</div>
          <p className="text-center text-base">
            Belum punya akun?{" "}
            <Link
              href="/register"
              className="link link-primary font-bold no-underline hover:underline"
            >
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>

      <StatusModal
        modal={statusModal}
        onClose={() => setStatusModal(null)}
      />
    </div>
  );
}