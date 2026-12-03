"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { ApiError, Post } from "@/types";

function EditPostContent() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState<boolean>(true);
  const [isForbidden, setIsForbidden] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user || !id) return;

    const loadPost = async () => {
      setLoading(true);
      try {
        const res = await apiFetch<{ data: Post }>(`/posts/${id}`);
        if (res.data.user_id !== user.id) {
          setIsForbidden(true);
          setError(
            "403 Forbidden: Anda hanya dapat mengedit post milik sendiri."
          );
          return;
        }
        setTitle(res.data.title);
        setContent(res.data.content);
      } catch (err) {
        const apiErr = err as ApiError;
        setError(apiErr.message || "Gagal memuat data post.");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [user, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      await apiFetch(`/posts/${id}`, {
        method: "PUT",
        body: JSON.stringify({ title, content }),
      });
      router.push(`/posts/${id}`);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message || "Gagal memperbarui post.");
      if (apiErr.errors) {
        setFieldErrors(apiErr.errors);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || authLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (isForbidden) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div role="alert" className="alert alert-error">
          <span>{error}</span>
        </div>
        <Link href="/posts" className="btn btn-primary btn-sm">
          ← Kembali ke Daftar Post
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-4">
        <Link href={`/posts/${id}`} className="btn btn-ghost btn-sm">
          ← Kembali ke Detail Post
        </Link>
      </div>

      <div className="card bg-base-100 shadow-md border border-base-300">
        <div className="card-body">
          <h1 className="card-title text-2xl font-bold mb-4">Edit Post</h1>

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
              <Link href={`/posts/${id}`} className="btn btn-ghost">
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
                  "Simpan Perubahan"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function EditPostPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center h-64">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      }
    >
      <EditPostContent />
    </Suspense>
  );
}