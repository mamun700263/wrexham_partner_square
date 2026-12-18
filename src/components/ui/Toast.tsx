"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./Icon";
import { IconButton } from "./Button";

type ToastContextValue = { showToast: (message: string) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

/** Call `const { showToast } = useToast()` from any client component under <ToastProvider>. */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const dismiss = useCallback(() => setMessage(null), []);

  const showToast = useCallback((next: string) => {
    setMessage(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 5000);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-6 bottom-6 z-30" aria-live="polite" role="status">
        {message && (
          <div className="inline-flex items-center gap-3 rounded-md border border-status-green-border bg-surface-container-lowest px-4 py-3 text-on-surface shadow-md">
            <Icon name="check_circle" className="text-headline-md text-status-green-text" />
            <span className="font-body text-body-sm">{message}</span>
            <IconButton icon="close" label="Dismiss notification" className="h-6 w-6" onClick={dismiss} />
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}
