"use client";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  postTitle: string;
  isDeleting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmModal({
  isOpen,
  postTitle,
  isDeleting,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <dialog className="modal modal-open backdrop-blur-xs">
      <div className="modal-box rounded-2xl p-6 sm:p-7 max-w-md shadow-2xl border border-base-300">
        <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4 font-extrabold text-xl">
          !
        </div>
        <h3 className="font-extrabold text-xl text-base-content">
          Konfirmasi Hapus Post
        </h3>
        <p className="py-3 text-base text-base-content/80 leading-relaxed">
          Apakah Anda yakin ingin menghapus post{" "}
          <span className="font-bold text-base-content">
            &ldquo;{postTitle}&rdquo;
          </span>
          ? Tindakan ini tidak dapat dibatalkan.
        </p>
        <div className="modal-action mt-5 gap-2.5">
          <button
            type="button"
            className="btn bg-slate-200 hover:bg-slate-300 text-slate-800 border-none rounded-xl font-semibold"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Batal
          </button>
          <button
            type="button"
            className="btn bg-rose-600 hover:bg-rose-700 text-white border-none rounded-xl font-semibold shadow-xs"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              "Ya, Hapus Post"
            )}
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={onCancel}>
          close
        </button>
      </form>
    </dialog>
  );
}