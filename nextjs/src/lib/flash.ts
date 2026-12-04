import { StatusModalData } from "@/components/StatusModal";

const FLASH_MODAL_KEY = "postmanager_flash_modal";

export function setFlashModal(data: StatusModalData): void {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(FLASH_MODAL_KEY, JSON.stringify(data));
  }
}

export function consumeFlashModal(): StatusModalData | null {
  if (typeof window === "undefined") return null;

  const raw = sessionStorage.getItem(FLASH_MODAL_KEY);
  if (!raw) return null;

  sessionStorage.removeItem(FLASH_MODAL_KEY);
  try {
    return JSON.parse(raw) as StatusModalData;
  } catch {
    return null;
  }
}