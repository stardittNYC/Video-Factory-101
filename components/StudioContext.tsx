"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Lightbox } from "@/components/Lightbox";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface StudioContextValue {
  notify: (message: string, action?: ToastAction) => void;
  openLightbox: (src: string, alt: string) => void;
  copyText: (text: string, message?: string) => Promise<boolean>;
}

interface ToastState {
  message: string;
  action?: ToastAction;
}

interface LightboxState {
  src: string;
  alt: string;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const dismissToast = useCallback(() => {
    clearTimer();
    setToast(null);
  }, [clearTimer]);

  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  const notify = useCallback(
    (message: string, action?: ToastAction) => {
      clearTimer();
      setToast({ message, action });
      const duration = action ? 5500 : 2400;
      timerRef.current = window.setTimeout(() => {
        setToast(null);
        timerRef.current = null;
      }, duration);
    },
    [clearTimer],
  );

  const openLightbox = useCallback((src: string, alt: string) => {
    setLightbox({ src, alt });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const copyText = useCallback(
    async (text: string, message = "Tersalin ke clipboard") => {
      let ok = false;

      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch {
          ok = false;
        }
      }

      if (!ok && typeof document !== "undefined") {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        try {
          area.select();
          area.setSelectionRange(0, text.length);
          ok = document.execCommand("copy");
        } catch {
          ok = false;
        } finally {
          area.remove();
        }
      }

      if (!ok) {
        notify("Clipboard tidak tersedia di browser ini");
        return false;
      }

      notify(message);
      return true;
    },
    [notify],
  );

  const value = useMemo<StudioContextValue>(
    () => ({
      notify,
      openLightbox,
      copyText,
    }),
    [notify, openLightbox, copyText],
  );

  return (
    <StudioContext.Provider value={value}>
      {children}

      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed top-1.5 right-3 z-[80] flex max-w-[min(22rem,calc(100vw-1.5rem))] items-center gap-3 border border-[#111] bg-[#111] px-3 py-2 text-sm text-white"
        >
          <span className="pointer-events-auto">{toast.message}</span>
          {toast.action ? (
            <button
              type="button"
              onClick={() => {
                const action = toast.action;
                dismissToast();
                action?.onClick();
              }}
              className="pointer-events-auto shrink-0 whitespace-nowrap border border-white bg-white px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-[#111] hover:bg-[#e5e5e5]"
            >
              {toast.action.label}
            </button>
          ) : null}
        </div>
      ) : null}

      {lightbox ? (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={closeLightbox}
        />
      ) : null}
    </StudioContext.Provider>
  );
}

export function useStudio(): StudioContextValue {
  const context = useContext(StudioContext);
  if (!context) {
    throw new Error("useStudio must be used within a StudioProvider");
  }
  return context;
}
