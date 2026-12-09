"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "noted">("idle");

  return (
    <form
      className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setStatus("noted");
      }}
    >
      <div className="grid gap-4">
        <label className="block text-sm font-medium text-ink" htmlFor="contact-name">
          Name
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="mt-1.5 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-base font-normal text-ink"
          />
        </label>
        <label className="block text-sm font-medium text-ink" htmlFor="contact-email">
          Email
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-base font-normal text-ink"
          />
        </label>
        <label className="block text-sm font-medium text-ink" htmlFor="contact-message">
          Message
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            className="mt-1.5 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-base font-normal text-ink"
          />
        </label>
      </div>
      <Button type="submit" className="mt-6">
        Send message
      </Button>
      <p role="status" className="mt-3 min-h-5 text-sm text-neutral-700">
        {status === "noted" ? "Thanks. This form is not connected, so the message was not sent." : "Nothing you type here is stored or emailed."}
      </p>
    </form>
  );
}
