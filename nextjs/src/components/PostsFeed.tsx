"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { consumeFlashModal } from "@/lib/flash";
import { ApiError, PaginatedResponse, Post } from "@/types";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";
import StatusModal, { StatusModalData } from "@/components/StatusModal";

interface PostsFeedProps {
  onlyMine?: boolean;
}

export default function PostsFeed({ onlyMine = false }: PostsFeedProps) {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [postsData, setPostsData] = useState<PaginatedResponse<Post> | null>(
    null
  );
  const [page, setPage] = useState<number>(1);
  const [perPage, setPerPage] = useState<number>(5);
  const [loadingPosts, setLoadingPosts] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [statusModal, setStatusModal] = useState<StatusModalData | null>(null);

  const [postToDelete, setPostToDelete] = useState<Post | null>(null);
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

  const fetchPosts = useCallback(async () => {
    if (!user) return;
    setLoadingPosts(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        page: String(page),
        per_page: String(perPage),
      });
      if (onlyMine) {
        params.set("mine", "1");
      }

      const res = await apiFetch<PaginatedResponse<Post>>(
        `/posts?${params.toString()}`
      );
      setPostsData(res);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message || "Gagal memuat daftar post.");
    } finally {
      setLoadingPosts(false);
    }
  }, [user, page, perPage, onlyMine]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleDeleteConfirm = async () => {
    if (!postToDelete) return;
    const deletedTitle = postToDelete.title;
    setIsDeleting(true);

    try {
      await apiFetch(`/posts/${postToDelete.id}`, {
        method: "DELETE",
      });
      setPostToDelete(null);

      if (postsData && postsData.data.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        fetchPosts();
      }

      setStatusModal({
        type: "success",
        title: "Post Berhasil Dihapus",
        message: `Post “${deletedTitle}” telah berhasil dihapus secara permanen.`,
      });
    } catch (err) {
      const apiErr = err as ApiError;
      setPostToDelete(null);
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

  if (authLoading || (!user && loadingPosts)) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Kontrol Pagination */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-base-100 p-6 sm:p-7 rounded-2xl shadow-sm border border-base-300/80">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {onlyMine ? "Post Saya" : "Daftar Post"}
          </h1>
          <p className="text-base text-base-content/70 mt-1">
            {onlyMine
              ? "Kelola seluruh tulisan yang telah Anda publikasikan"
              : "Jelajahi tulisan terbaru dari seluruh pengguna"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <select
            className="select select-bordered rounded-xl font-medium text-base"
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(1);
            }}
            aria-label="Jumlah data per halaman"
          >
            <option value={5}>5 per halaman</option>
            <option value={10}>10 per halaman</option>
          </select>
          <Link
            href="/posts/create"
            className="btn btn-primary rounded-xl font-semibold shadow-sm"
          >
            + Buat Post Baru
          </Link>
        </div>
      </div>

      {error && (
        <div role="alert" className="alert alert-error rounded-2xl text-base">
          <span>{error}</span>
        </div>
      )}

      {/* Daftar Post */}
      {loadingPosts ? (
        <div className="flex justify-center py-16">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      ) : postsData && postsData.data.length === 0 ? (
        <div className="card bg-base-100 rounded-2xl shadow-sm border border-base-300/80">
          <div className="card-body items-center text-center py-14">
            <h3 className="font-bold text-xl">
              {onlyMine ? "Anda belum memiliki post" : "Belum ada post"}
            </h3>
            <p className="text-base text-base-content/70 mb-5">
              {onlyMine
                ? "Mulai tulis artikel pertama Anda sekarang."
                : "Jadilah yang pertama membagikan artikel baru."}
            </p>
            <Link
              href="/posts/create"
              className="btn btn-primary rounded-xl font-semibold"
            >
              Buat Post Pertama
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-5">
          {postsData?.data.map((post) => {
            const isOwner = user?.id === post.user_id;
            const authorName = post.user?.name || "Unknown";
            const authorInitial = authorName.charAt(0).toUpperCase();

            return (
              <article
                key={post.id}
                className="card bg-base-100 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 border border-base-300/80"
              >
                <div className="card-body p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-base-200 text-base-content/80 font-bold flex items-center justify-center text-sm">
                        {authorInitial}
                      </div>
                      <span className="font-semibold text-sm text-base-content/80">
                        {authorName}
                      </span>
                      <span className="text-base-content/40">•</span>
                      <span className="text-sm text-base-content/60">
                        {new Date(post.created_at).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    {isOwner && (
                      <span className="badge badge-primary badge-soft font-semibold px-3 py-3 rounded-lg">
                        Milik Anda
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/posts/${post.id}`}
                    className="text-xl sm:text-2xl font-bold text-base-content hover:text-primary transition-colors leading-snug"
                  >
                    {post.title}
                  </Link>

                  <p className="text-base text-base-content/75 line-clamp-2 mt-1.5 leading-relaxed">
                    {post.content}
                  </p>

                  <div className="card-actions justify-between items-center mt-5 pt-4 border-t border-base-200">
                    <Link
                      href={`/posts/${post.id}`}
                      className="btn btn-ghost rounded-xl font-semibold text-primary hover:bg-primary/10 px-4"
                    >
                      Baca Selengkapnya →
                    </Link>

                    {isOwner && (
                      <div className="flex gap-2.5">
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
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => setPostToDelete(post)}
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
                          Hapus
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Kontrol Server-Side Pagination */}
      {postsData && postsData.last_page > 1 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-base-100 p-5 rounded-2xl shadow-sm border border-base-300/80">
          <span className="text-base text-base-content/70">
            Menampilkan{" "}
            <span className="font-semibold text-base-content">
              {postsData.from ?? 0}–{postsData.to ?? 0}
            </span>{" "}
            dari{" "}
            <span className="font-semibold text-base-content">
              {postsData.total}
            </span>{" "}
            post
          </span>

          <div className="join">
            <button
              type="button"
              className="join-item btn font-semibold"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              « Prev
            </button>
            {Array.from({ length: postsData.last_page }, (_, idx) => idx + 1).map(
              (pageNum) => (
                <button
                  type="button"
                  key={pageNum}
                  className={`join-item btn font-semibold ${
                    pageNum === page ? "btn-primary" : ""
                  }`}
                  onClick={() => setPage(pageNum)}
                >
                  {pageNum}
                </button>
              )
            )}
            <button
              type="button"
              className="join-item btn font-semibold"
              disabled={page >= postsData.last_page}
              onClick={() =>
                setPage((p) => Math.min(postsData.last_page, p + 1))
              }
            >
              Next »
            </button>
          </div>
        </div>
      )}

      <DeleteConfirmModal
        isOpen={Boolean(postToDelete)}
        postTitle={postToDelete?.title || ""}
        isDeleting={isDeleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setPostToDelete(null)}
      />

      <StatusModal
        modal={statusModal}
        onClose={() => setStatusModal(null)}
      />
    </div>
  );
}