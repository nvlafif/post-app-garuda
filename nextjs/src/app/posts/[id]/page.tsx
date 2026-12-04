"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { consumeFlashModal, setFlashModal } from "@/lib/flash";
import { ApiError, Post } from "@/types";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import StatusModal, { StatusModalData } from "@/components/StatusModal";

function PostDetailContent() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [statusModal, setStatusModal] = useState<StatusModalData | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    const flash = consumeFlashModal();
    if (flash) {
      setStatusModal(flash);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (authLoading || !user || !id) return;

    const loadPost = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await apiFetch<{ data: Post }>(`/posts/${id}`);
        setPost(res.data);
      } catch (err) {
        const apiErr = err as ApiError;
        setError(apiErr.message || "Post tidak ditemukan.");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [authLoading, user, id]);

  const handleDeleteConfirm = async () => {
    if (!post) return;
    const deletedTitle = post.title;
    setIsDeleting(true);

    try {
      await apiFetch(`/posts/${post.id}`, {
        method: "DELETE",
      });
      setIsDeleteOpen(false);
      setFlashModal({
        type: "success",
        title: "Post Berhasil Dihapus",
        message: `Post “${deletedTitle}” telah berhasil dihapus secara permanen.`,
      });
      router.push("/posts");
    } catch (err) {
      const apiErr = err as ApiError;
      setIsDeleteOpen(false);
      setStatusModal({
        type: "error",
        title: "Gagal Menghapus Post",
        message:
          apiErr.message || "Terjadi kesalahan saat mencoba menghapus post.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading || authLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (error && !post) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <div role="alert" className="alert alert-error rounded-2xl text-base">
          <span>{error}</span>
        </div>
        <Link href="/posts" className="btn btn-primary rounded-xl font-semibold">
          ← Kembali ke Daftar Post
        </Link>
      </div>
    );
  }

  if (!post) return null;

  const isOwner = Number(user?.id) === Number(post.user_id);
  const authorName = post.user?.name || "Unknown";
  const authorInitial = authorName.charAt(0).toUpperCase();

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

      <article className="card bg-base-100 rounded-2xl shadow-sm border border-base-300/80">
        <div className="card-body p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-base-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/15 text-primary font-bold flex items-center justify-center text-base">
                {authorInitial}
              </div>
              <div>
                <p className="font-bold text-base text-base-content">
                  {authorName}
                </p>
                <p className="text-sm text-base-content/60">
                  Dipublikasikan pada{" "}
                  {new Date(post.created_at).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            {isOwner && (
              <span className="badge badge-primary badge-soft font-semibold px-3 py-3 rounded-lg">
                Milik Anda
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-base-content leading-snug mb-4">
            {post.title}
          </h1>

          <div className="text-base sm:text-lg text-base-content/85 leading-relaxed whitespace-pre-line">
            {post.content}
          </div>

          {isOwner && (
            <div className="card-actions justify-end gap-2.5 mt-8 pt-5 border-t border-base-200">
              <Link
                href={`/posts/${post.id}/edit`}
                className="btn btn-primary rounded-xl font-semibold shadow-xs gap-1.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path d="m5.433 13.917 1.262-3.155A4 4 0 0 1 7.58 9.42l6.92-6.918a2.121 2.121 0 0 1 3 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 0 1-.65-.65Z" />
                  <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0 0 10 3H4.75A2.75 2.75 0 0 0 2 5.75v9.5A2.75 2.75 0 0 0 4.75 18h9.5A2.75 2.75 0 0 0 17 15.25V10a.75.75 0 0 0-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5Z" />
                </svg>
                Edit Post
              </Link>
              <button
                type="button"
                onClick={() => setIsDeleteOpen(true)}
                className="btn bg-rose-600 hover:bg-rose-700 text-white border-none rounded-xl font-semibold shadow-xs gap-1.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                Hapus Post
              </button>
            </div>
          )}
        </div>
      </article>

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        postTitle={post.title}
        isDeleting={isDeleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsDeleteOpen(false)}
      />

      <StatusModal
        modal={statusModal}
        onClose={() => setStatusModal(null)}
      />
    </div>
  );
}

export default function PostDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center h-64">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      }
    >
      <PostDetailContent />
    </Suspense>
  );
}