"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

export function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const reactId = useId();
  const panelId = `faq-panel-${reactId}`;
  const buttonId = `faq-button-${reactId}`;

  return (
    <div className="border-b border-neutral-200">
      <h3>
        <button
          id={buttonId}
          type="button"
          className="flex w-full items-center justify-between gap-6 py-5 text-left font-heading text-lg font-medium text-ink"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {question}
          <span
            aria-hidden="true"
            className={cn(
              "grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ocean-50 text-xl leading-none text-ocean-700 transition-transform",
              open && "rotate-45",
            )}
          >
            +
          </span>
        </button>
      </h3>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
        <p className="max-w-2xl pb-5 text-sm leading-relaxed text-neutral-700 md:text-base">{answer}</p>
      </div>
    </div>
  );
}
