"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { ApiError } from "@/types";

export default function CreatePostPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setTitle("");
    setContent("");
    setError(null);
    setFieldErrors({});
  }, []);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      await apiFetch("/posts", {
        method: "POST",
        body: JSON.stringify({ title, content }),
      });
      setTitle("");
      setContent("");
      router.push("/posts");
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message || "Gagal membuat post.");
      if (apiErr.errors) {
        setFieldErrors(apiErr.errors);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-4">
        <Link href="/posts" className="btn btn-ghost rounded-xl font-semibold">
          ← Kembali ke Daftar Post
        </Link>
      </div>

      <div className="card bg-base-100 rounded-2xl shadow-sm border border-base-300/80">
        <div className="card-body p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-5">
            Buat Post Baru
          </h1>

          {error && (
            <div
              role="alert"
              className="alert alert-error rounded-xl text-base mb-5"
            >
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="title" className="text-base font-semibold">
                Judul Post
              </label>
              <input
                id="title"
                type="text"
                autoComplete="off"
                placeholder="Masukkan judul artikel yang menarik"
                className={`input input-bordered h-12 text-base rounded-xl w-full ${
                  fieldErrors.title ? "input-error" : ""
                }`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              {fieldErrors.title && (
                <span className="text-error text-sm">
                  {fieldErrors.title[0]}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="content" className="text-base font-semibold">
                Konten
              </label>
              <textarea
                id="content"
                rows={7}
                placeholder="Tulis isi post Anda di sini..."
                className={`textarea textarea-bordered text-base leading-relaxed rounded-xl w-full ${
                  fieldErrors.content ? "textarea-error" : ""
                }`}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
              {fieldErrors.content && (
                <span className="text-error text-sm">
                  {fieldErrors.content[0]}
                </span>
              )}
            </div>

            <div className="card-actions justify-end mt-6 gap-2">
              <Link
                href="/posts"
                className="btn btn-ghost rounded-xl font-semibold"
              >
                Batal
              </Link>
              <button
                type="submit"
                className="btn btn-primary rounded-xl font-semibold px-6"
                disabled={submitting}
              >
                {submitting ? (
                  <span className="loading loading-spinner loading-sm"></span>
                ) : (
                  "Simpan Post"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}