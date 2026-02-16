import React, { createContext, useContext, useMemo, useState } from "react";

export type ToastItem = { id: string; title: string; message?: string };

type ToastCtx = {
  push: (t: Omit<ToastItem, "id">) => void;
};

const ToastContext = createContext<ToastCtx | null>(null);

export function useToasts() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToasts must be used within ToastProvider");
  return ctx;
}

/**
 * ToastProvider wraps the app area that needs to trigger toasts.
 * It renders the toast stack once, and exposes a push() API via context.
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const api = useMemo<ToastCtx>(
    () => ({
      push(t) {
        const id = crypto.randomUUID();
        const toast: ToastItem = { id, ...t };
        setItems((prev) => [toast, ...prev].slice(0, 4));
        window.setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== id)), 3200);
      }
    }),
    []
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toastWrap" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className="toast">
            <div className="toastMark">CA</div>
            <div className="toastBody">
              <div className="toastTitle">{t.title}</div>
              {t.message && <div className="toastMsg">{t.message}</div>}
            </div>
            <button
              className="toastX"
              onClick={() => setItems((p) => p.filter((x) => x.id !== t.id))}
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export default ToastProvider;
