"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "saved-locally">("idle");

  return (
    <form
      className="max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        setStatus("saved-locally");
      }}
    >
      <label htmlFor="newsletter-email" className="text-sm font-medium text-white">
        Stay in the loop
      </label>
      <p className="mt-1 text-sm leading-relaxed text-white">A short note when a turtle goes home. This list is not connected yet.</p>
      <div className="mt-3 flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full rounded-full border border-white/40 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-neutral-700"
        />
        <Button type="submit" variant="on-dark">
          Join
        </Button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-white">
        {status === "saved-locally" ? "Thanks. Nothing was stored — the mailing list is still a placeholder." : ""}
      </p>
    </form>
  );
}
