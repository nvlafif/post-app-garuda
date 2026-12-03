"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { ApiError, PaginatedResponse, Post } from "@/types";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";

export default function PostsListPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [postsData, setPostsData] = useState<PaginatedResponse<Post> | null>(
    null
  );
  const [page, setPage] = useState<number>(1);
  const [perPage, setPerPage] = useState<number>(5);
  const [loadingPosts, setLoadingPosts] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [postToDelete, setPostToDelete] = useState<Post | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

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
      const res = await apiFetch<PaginatedResponse<Post>>(
        `/posts?page=${page}&per_page=${perPage}`
      );
      setPostsData(res);
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message || "Gagal memuat daftar post.");
    } finally {
      setLoadingPosts(false);
    }
  }, [user, page, perPage]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleDeleteConfirm = async () => {
    if (!postToDelete) return;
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
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message || "Gagal menghapus post.");
      setPostToDelete(null);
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-base-100 p-6 rounded-box shadow-sm border border-base-300">
        <div>
          <h1 className="text-2xl font-bold">Daftar Post</h1>
          <p className="text-sm text-base-content/70">
            Menampilkan semua artikel dengan server-side pagination
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            className="select select-bordered select-sm"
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
          <Link href="/posts/create" className="btn btn-primary btn-sm">
            + Buat Post Baru
          </Link>
        </div>
      </div>

      {error && (
        <div role="alert" className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      {/* Daftar Post */}
      {loadingPosts ? (
        <div className="flex justify-center py-12">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      ) : postsData && postsData.data.length === 0 ? (
        <div className="card bg-base-100 shadow-sm border border-base-300">
          <div className="card-body items-center text-center py-12">
            <h3 className="font-bold text-lg">Belum ada post</h3>
            <p className="text-base-content/70 mb-4">
              Jadilah yang pertama membuat post baru.
            </p>
            <Link href="/posts/create" className="btn btn-primary">
              Buat Post Pertama
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {postsData?.data.map((post) => {
            const isOwner = user?.id === post.user_id;
            return (
              <div
                key={post.id}
                className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow border border-base-300"
              >
                <div className="card-body">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <Link
                      href={`/posts/${post.id}`}
                      className="card-title text-lg hover:text-primary transition-colors"
                    >
                      {post.title}
                    </Link>
                    <div className="flex items-center gap-2">
                      {isOwner && (
                        <span className="badge badge-primary badge-outline badge-sm">
                          Milik Anda
                        </span>
                      )}
                      <span className="badge badge-ghost badge-sm">
                        Oleh: {post.user?.name || "Unknown"}
                      </span>
                    </div>
                  </div>

                  <p className="text-base-content/80 line-clamp-2 mt-1">
                    {post.content}
                  </p>

                  <div className="card-actions justify-between items-center mt-4 pt-3 border-t border-base-200">
                    <span className="text-xs text-base-content/60">
                      Dibuat:{" "}
                      {new Date(post.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>

                    <div className="flex gap-2">
                      <Link
                        href={`/posts/${post.id}`}
                        className="btn btn-ghost btn-sm"
                      >
                        Detail
                      </Link>
                      {isOwner && (
                        <>
                          <Link
                            href={`/posts/${post.id}/edit`}
                            className="btn btn-warning btn-outline btn-sm"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => setPostToDelete(post)}
                            className="btn btn-error btn-outline btn-sm"
                          >
                            Hapus
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Kontrol Server-Side Pagination */}
      {postsData && postsData.last_page > 1 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-base-100 p-4 rounded-box shadow-sm border border-base-300">
          <span className="text-sm text-base-content/70">
            Menampilkan {postsData.from ?? 0}–{postsData.to ?? 0} dari{" "}
            <span className="font-semibold">{postsData.total}</span> post
          </span>

          <div className="join">
            <button
              type="button"
              className="join-item btn btn-sm"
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
                  className={`join-item btn btn-sm ${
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
              className="join-item btn btn-sm"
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
    </div>
  );
}