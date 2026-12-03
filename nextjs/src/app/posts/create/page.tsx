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
        <Link href="/posts" className="btn btn-ghost btn-sm">
          ← Kembali ke Daftar Post
        </Link>
      </div>

      <div className="card bg-base-100 shadow-md border border-base-300">
        <div className="card-body">
          <h1 className="card-title text-2xl font-bold mb-4">Buat Post Baru</h1>

          {error && (
            <div role="alert" className="alert alert-error text-sm mb-4">
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="title" className="text-sm font-medium">
                Judul Post
              </label>
              <input
                id="title"
                type="text"
                placeholder="Masukkan judul post"
                className={`input input-bordered w-full ${
                  fieldErrors.title ? "input-error" : ""
                }`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              {fieldErrors.title && (
                <span className="text-error text-xs">
                  {fieldErrors.title[0]}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="content" className="text-sm font-medium">
                Konten
              </label>
              <textarea
                id="content"
                rows={6}
                placeholder="Tulis isi post Anda di sini..."
                className={`textarea textarea-bordered w-full ${
                  fieldErrors.content ? "textarea-error" : ""
                }`}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
              {fieldErrors.content && (
                <span className="text-error text-xs">
                  {fieldErrors.content[0]}
                </span>
              )}
            </div>

            <div className="card-actions justify-end mt-6">
              <Link href="/posts" className="btn btn-ghost">
                Batal
              </Link>
              <button
                type="submit"
                className="btn btn-primary"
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