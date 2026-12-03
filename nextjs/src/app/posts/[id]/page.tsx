"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { ApiError, Post } from "@/types";
import DeleteConfirmModal from "@/components/DeleteConfirmModal";

function PostDetailContent() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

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
        setPost(res.data);
      } catch (err) {
        const apiErr = err as ApiError;
        setError(apiErr.message || "Post tidak ditemukan.");
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [user, id]);

  const handleDelete = async () => {
    if (!post) return;
    setIsDeleting(true);
    try {
      await apiFetch(`/posts/${post.id}`, { method: "DELETE" });
      router.push("/posts");
    } catch (err) {
      const apiErr = err as ApiError;
      setError(apiErr.message || "Gagal menghapus post.");
      setShowDeleteModal(false);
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

  if (error || !post) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div role="alert" className="alert alert-error">
          <span>{error || "Post tidak ditemukan."}</span>
        </div>
        <Link href="/posts" className="btn btn-primary btn-sm">
          ← Kembali ke Daftar Post
        </Link>
      </div>
    );
  }

  const isOwner = user?.id === post.user_id;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex justify-between items-center">
        <Link href="/posts" className="btn btn-ghost btn-sm">
          ← Kembali ke Daftar Post
        </Link>

        {isOwner && (
          <div className="flex gap-2">
            <Link
              href={`/posts/${post.id}/edit`}
              className="btn btn-warning btn-sm"
            >
              Edit Post
            </Link>
            <button
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="btn btn-error btn-sm"
            >
              Hapus Post
            </button>
          </div>
        )}
      </div>

      <article className="card bg-base-100 shadow-md border border-base-300">
        <div className="card-body">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="badge badge-primary">
              Penulis: {post.user?.name || "Unknown"}
            </span>
            <span className="text-xs text-base-content/60">
              Dipublikasikan:{" "}
              {new Date(post.created_at).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>

          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

          <div className="divider my-0"></div>

          <div className="whitespace-pre-line text-base-content/90 leading-relaxed pt-4">
            {post.content}
          </div>
        </div>
      </article>

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        postTitle={post.title}
        isDeleting={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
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