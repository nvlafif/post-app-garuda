"use client";

export interface StatusModalData {
  type: "success" | "error";
  title: string;
  message: string;
}

interface StatusModalProps {
  modal: StatusModalData | null;
  onClose: () => void;
}

export default function StatusModal({ modal, onClose }: StatusModalProps) {
  if (!modal) return null;

  const isSuccess = modal.type === "success";

  return (
    <dialog className="modal modal-open backdrop-blur-xs">
      <div className="modal-box rounded-2xl p-6 sm:p-7 max-w-md shadow-2xl border border-base-300">
        {isSuccess ? (
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6"
            >
              <path
                fillRule="evenodd"
                d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        ) : (
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4 font-extrabold text-xl">
            !
          </div>
        )}

        <h3 className="font-extrabold text-xl text-base-content">
          {modal.title}
        </h3>
        <p className="py-3 text-base text-base-content/80 leading-relaxed">
          {modal.message}
        </p>

        <div className="modal-action mt-5">
          <button
            type="button"
            onClick={onClose}
            className={
              isSuccess
                ? "btn btn-primary rounded-xl font-semibold shadow-xs px-6"
                : "btn bg-rose-600 hover:bg-rose-700 text-white border-none rounded-xl font-semibold shadow-xs px-6"
            }
          >
            {isSuccess ? "Oke" : "Tutup"}
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={onClose}>
          close
        </button>
      </form>
    </dialog>
  );
}