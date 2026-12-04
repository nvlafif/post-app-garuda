"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/types";

export default function RegisterPage() {
  const { register, user, loading } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/posts");
    }
  }, [user, loading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      await register(name, email, password, passwordConfirmation);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message || "Registrasi gagal.");
      if (apiErr.errors) {
        setFieldErrors(apiErr.errors);
      }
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
              Buat Akun Baru
            </h1>
            <p className="text-base text-base-content/70 mt-1">
              Mulai menulis dan mengelola post Anda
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
              <label htmlFor="name" className="text-base font-semibold">
                Nama Lengkap
              </label>
              <input
                id="name"
                type="text"
                placeholder="Masukkan nama Anda"
                className={`input input-bordered h-12 text-base rounded-xl w-full ${
                  fieldErrors.name ? "input-error" : ""
                }`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              {fieldErrors.name && (
                <span className="text-error text-sm">
                  {fieldErrors.name[0]}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-base font-semibold">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="nama@email.com"
                className={`input input-bordered h-12 text-base rounded-xl w-full ${
                  fieldErrors.email ? "input-error" : ""
                }`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {fieldErrors.email && (
                <span className="text-error text-sm">
                  {fieldErrors.email[0]}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-base font-semibold">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Minimal 8 karakter"
                className={`input input-bordered h-12 text-base rounded-xl w-full ${
                  fieldErrors.password ? "input-error" : ""
                }`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
              {fieldErrors.password && (
                <span className="text-error text-sm">
                  {fieldErrors.password[0]}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="password_confirmation"
                className="text-base font-semibold"
              >
                Konfirmasi Password
              </label>
              <input
                id="password_confirmation"
                type="password"
                placeholder="Ulangi password"
                className="input input-bordered h-12 text-base rounded-xl w-full"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                required
                minLength={8}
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
                  "Buat Akun"
                )}
              </button>
            </div>
          </form>

          <div className="divider text-sm my-6">ATAU</div>
          <p className="text-center text-base">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="link link-primary font-bold no-underline hover:underline"
            >
              Sign In di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}