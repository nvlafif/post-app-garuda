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
    <div className="flex justify-center items-center py-8">
      <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-300">
        <div className="card-body">
          <h2 className="card-title text-2xl font-bold justify-center mb-1">
            Sign Up
          </h2>
          <p className="text-center text-sm text-base-content/70 mb-4">
            Buat akun baru untuk mulai menulis post
          </p>

          {error && (
            <div role="alert" className="alert alert-error text-sm mb-4">
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium">
                Nama Lengkap
              </label>
              <input
                id="name"
                type="text"
                placeholder="Masukkan nama Anda"
                className={`input input-bordered w-full ${
                  fieldErrors.name ? "input-error" : ""
                }`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              {fieldErrors.name && (
                <span className="text-error text-xs">
                  {fieldErrors.name[0]}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="nama@email.com"
                className={`input input-bordered w-full ${
                  fieldErrors.email ? "input-error" : ""
                }`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {fieldErrors.email && (
                <span className="text-error text-xs">
                  {fieldErrors.email[0]}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Minimal 8 karakter"
                className={`input input-bordered w-full ${
                  fieldErrors.password ? "input-error" : ""
                }`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
              {fieldErrors.password && (
                <span className="text-error text-xs">
                  {fieldErrors.password[0]}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password_confirmation"
                className="text-sm font-medium"
              >
                Konfirmasi Password
              </label>
              <input
                id="password_confirmation"
                type="password"
                placeholder="Ulangi password"
                className="input input-bordered w-full"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                required
                minLength={8}
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="btn btn-primary w-full"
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

          <div className="divider text-xs">ATAU</div>
          <p className="text-center text-sm">
            Sudah punya akun?{" "}
            <Link href="/login" className="link link-primary font-semibold">
              Sign In di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}