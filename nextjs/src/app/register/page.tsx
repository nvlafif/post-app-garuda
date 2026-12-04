"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { setFlashModal } from "@/lib/flash";
import { ApiError } from "@/types";
import StatusModal, { StatusModalData } from "@/components/StatusModal";

export default function RegisterPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [passwordConfirmation, setPasswordConfirmation] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [statusModal, setStatusModal] = useState<StatusModalData | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/posts");
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});

    try {
      await apiFetch("/register", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password,
          password_confirmation: passwordConfirmation,
        }),
      });

      setName("");
      setEmail("");
      setPassword("");
      setPasswordConfirmation("");

      setFlashModal({
        type: "success",
        title: "Registrasi Berhasil",
        message:
          "Akun baru Anda telah berhasil dibuat. Silakan Sign In menggunakan email dan password yang telah didaftarkan.",
      });

      router.push("/login");
    } catch (err) {
      const apiErr = err as ApiError;
      if (apiErr.errors) {
        setFieldErrors(apiErr.errors);
      }
      setStatusModal({
        type: "error",
        title: "Registrasi Gagal",
        message:
          apiErr.message ||
          "Periksa kembali data pendaftaran Anda dan silakan coba lagi.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || user) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-6 sm:mt-10">
      <div className="card bg-base-100 rounded-2xl shadow-sm border border-base-300/80">
        <div className="card-body p-6 sm:p-8">
          <div className="text-center mb-5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Buat Akun Baru
            </h1>
            <p className="text-base text-base-content/70 mt-1">
              Daftarkan akun untuk mulai menulis dan mengelola post
            </p>
          </div>

          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
            <div className="form-control">
              <label className="label pb-1.5" htmlFor="name">
                <span className="label-text font-semibold text-base">
                  Nama Lengkap
                </span>
              </label>
              <input
                id="name"
                type="text"
                className="input input-bordered w-full rounded-xl text-base"
                placeholder="Masukkan nama lengkap..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={255}
              />
              {fieldErrors.name && (
                <span className="text-error text-sm mt-1">
                  {fieldErrors.name[0]}
                </span>
              )}
            </div>

            <div className="form-control">
              <label className="label pb-1.5" htmlFor="email">
                <span className="label-text font-semibold text-base">
                  Email
                </span>
              </label>
              <input
                id="email"
                type="email"
                className="input input-bordered w-full rounded-xl text-base"
                placeholder="nama@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {fieldErrors.email && (
                <span className="text-error text-sm mt-1">
                  {fieldErrors.email[0]}
                </span>
              )}
            </div>

            <div className="form-control">
              <label className="label pb-1.5" htmlFor="password">
                <span className="label-text font-semibold text-base">
                  Password
                </span>
              </label>
              <input
                id="password"
                type="password"
                className="input input-bordered w-full rounded-xl text-base"
                placeholder="Minimal 8 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
              {fieldErrors.password && (
                <span className="text-error text-sm mt-1">
                  {fieldErrors.password[0]}
                </span>
              )}
            </div>

            <div className="form-control">
              <label className="label pb-1.5" htmlFor="password_confirmation">
                <span className="label-text font-semibold text-base">
                  Konfirmasi Password
                </span>
              </label>
              <input
                id="password_confirmation"
                type="password"
                className="input input-bordered w-full rounded-xl text-base"
                placeholder="Ulangi password"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                required
                minLength={8}
              />
              {fieldErrors.password_confirmation && (
                <span className="text-error text-sm mt-1">
                  {fieldErrors.password_confirmation[0]}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary w-full rounded-xl font-semibold shadow-xs mt-2"
            >
              {submitting ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                "Sign Up"
              )}
            </button>
          </form>

          <p className="text-center text-sm text-base-content/70 mt-5">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="text-primary font-semibold hover:underline"
            >
              Sign In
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