"use client";

import { useId, useRef } from "react";
import { TONE_CLASSES, type Tone } from "@/lib/constants/status";
import { cn } from "@/lib/utils/cn";

export type TabItem = {
  id: string;
  label: string;
  badge?: number;
  badgeTone?: Tone;
};

type TabsProps = {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  /** Describes the tab set for screen readers. */
  label: string;
  className?: string;
};

/**
 * Horizontal tab list with arrow-key navigation.
 * Render the active content yourself, wrapped in `<div role="tabpanel">`.
 */
export function Tabs({ tabs, activeId, onChange, label, className }: TabsProps) {
  const prefix = useId();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    refs.current[tabs[next].id]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn("flex flex-wrap items-center gap-6 border-b border-outline-variant", className)}
    >
      {tabs.map((tab, i) => {
        const selected = tab.id === activeId;
        const badgeTone = tab.badgeTone ?? "red";
        return (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[tab.id] = el;
            }}
            role="tab"
            id={`${prefix}-${tab.id}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "-mb-px inline-flex items-center gap-2 border-b-2 pb-3 font-label text-label-lg transition-colors duration-state-change",
              selected
                ? "border-accent text-accent"
                : "border-transparent text-on-surface-variant hover:text-on-surface",
            )}
          >
            <span>{tab.label}</span>
            {tab.badge !== undefined && tab.badge > 0 && (
              <span
                className={cn(
                  "inline-flex h-5 min-w-5 items-center justify-center rounded-full border px-1.5 font-label text-label-sm tabular-nums",
                  TONE_CLASSES[badgeTone],
                )}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
