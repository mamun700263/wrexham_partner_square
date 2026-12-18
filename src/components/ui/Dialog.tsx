"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils/cn";
import { IconButton } from "./Button";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  /** Action buttons, right-aligned in a footer bar. */
  footer?: React.ReactNode;
  /** "modal" is a centred dialog, "drawer" slides in from the right. */
  variant?: "modal" | "drawer";
};

/**
 * Shared dialog built on the native <dialog> element, so focus trapping,
 * Escape to close and the backdrop come from the browser.
 * Use <Modal> or <Drawer> instead of this directly.
 */
export function Dialog({ open, onClose, title, description, children, footer, variant = "modal" }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const isDrawer = variant === "drawer";

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop lands on the <dialog> itself, not its content.
        if (e.target === ref.current) onClose();
      }}
      className={cn(
        "border-outline-variant bg-surface-container-lowest p-0 shadow-xl backdrop:bg-scrim/30",
        isDrawer
          ? "surface-drawer m-0 ml-auto h-dvh max-h-none w-full max-w-md border-l"
          : "surface-modal w-full max-w-lg rounded-md border",
      )}
    >
      <div className={cn("flex flex-col", isDrawer && "h-full")}>
        <header className="flex items-start justify-between gap-4 border-b border-outline-variant px-6 py-4">
          <div>
            <h2 id={titleId} className="font-headline text-headline-md text-on-surface">
              {title}
            </h2>
            {description && (
              <p id={descId} className="mt-0.5 font-body text-body-sm text-on-surface-variant">
                {description}
              </p>
            )}
          </div>
          <IconButton icon="close" label="Close" onClick={onClose} />
        </header>
        <div className={cn("flex flex-col gap-4 p-6", isDrawer && "flex-1 overflow-y-auto")}>{children}</div>
        {footer && (
          <footer className="flex items-center justify-end gap-3 border-t border-outline-variant bg-surface px-6 py-4">
            {footer}
          </footer>
        )}
      </div>
    </dialog>
  );
}

export function Modal(props: Omit<DialogProps, "variant">) {
  return <Dialog variant="modal" {...props} />;
}

export function Drawer(props: Omit<DialogProps, "variant">) {
  return <Dialog variant="drawer" {...props} />;
}
