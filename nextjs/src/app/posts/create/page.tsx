"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { setFlashModal } from "@/lib/flash";
import { ApiError } from "@/types";
import StatusModal, { StatusModalData } from "@/components/StatusModal";

export default function CreatePostPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [statusModal, setStatusModal] = useState<StatusModalData | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});

    try {
      const submittedTitle = title.trim();

      await apiFetch("/posts", {
        method: "POST",
        body: JSON.stringify({ title: submittedTitle, content }),
      });

      setTitle("");
      setContent("");

      setFlashModal({
        type: "success",
        title: "Post Berhasil Dibuat",
        message: `Post “${submittedTitle}” telah berhasil dipublikasikan.`,
      });
      router.push("/posts");
    } catch (err) {
      const apiErr = err as ApiError;
      if (apiErr.errors) {
        setFieldErrors(apiErr.errors);
      }
      setStatusModal({
        type: "error",
        title: "Gagal Membuat Post",
        message:
          apiErr.message || "Terjadi kesalahan saat menyimpan post baru.",
      });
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
    <div className="max-w-3xl mx-auto space-y-5">
      <div>
        <Link
          href="/posts"
          className="btn btn-ghost rounded-xl font-semibold"
        >
          ← Kembali ke Daftar Post
        </Link>
      </div>

      <div className="card bg-base-100 rounded-2xl shadow-sm border border-base-300/80">
        <div className="card-body p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Buat Post Baru
          </h1>
          <p className="text-base text-base-content/70 mt-1 mb-5">
            Bagikan tulisan atau informasi terbaru Anda
          </p>

          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-5">
            <div className="form-control">
              <label className="label pb-1.5" htmlFor="title">
                <span className="label-text font-semibold text-base">
                  Judul Post
                </span>
              </label>
              <input
                id="title"
                type="text"
                className="input input-bordered w-full rounded-xl text-base"
                placeholder="Masukkan judul post..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={255}
              />
              {fieldErrors.title && (
                <span className="text-error text-sm mt-1">
                  {fieldErrors.title[0]}
                </span>
              )}
            </div>

            <div className="form-control">
              <label className="label pb-1.5" htmlFor="content">
                <span className="label-text font-semibold text-base">
                  Konten Post
                </span>
              </label>
              <textarea
                id="content"
                className="textarea textarea-bordered w-full rounded-xl text-base min-h-48 leading-relaxed"
                placeholder="Tulis isi artikel di sini..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
              {fieldErrors.content && (
                <span className="text-error text-sm mt-1">
                  {fieldErrors.content[0]}
                </span>
              )}
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <Link
                href="/posts"
                className="btn bg-slate-200 hover:bg-slate-300 text-slate-800 border-none rounded-xl font-semibold"
              >
                Batal
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary rounded-xl font-semibold shadow-xs"
              >
                {submitting ? (
                  <span className="loading loading-spinner loading-sm"></span>
                ) : (
                  "Publikasikan Post"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <StatusModal
        modal={statusModal}
        onClose={() => setStatusModal(null)}
      />
    </div>
  );
}