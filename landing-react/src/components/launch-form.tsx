"use client";

import { useState, type FormEvent } from "react";
import type { Content, Lang } from "@/content";

type Status = "idle" | "sending" | "done" | "failed";

/** Launch list, collected by Netlify Forms: Netlify finds the form in the built HTML thanks to `data-netlify`. */
export function LaunchForm({ lang, t }: { lang: Lang; t: Content["launch"] }) {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams([...fields].map(([name, value]) => [name, String(value)])),
      });
      setStatus(response.ok ? "done" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form name="launch" method="POST" data-netlify="true" data-netlify-honeypot="company" onSubmit={submit} className="mt-6 max-w-lg">
      <input type="hidden" name="form-name" value="launch" />
      <input type="hidden" name="language" value={lang} />
      <p hidden>
        <input name="company" aria-hidden="true" tabIndex={-1} autoComplete="off" />
      </p>
      {status !== "done" && (
        <div className="flex flex-col gap-3 sm:flex-row sm:rounded-full sm:bg-cream sm:p-1.5">
          <label htmlFor="email" className="sr-only">{t.label}</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t.placeholder}
            className="min-h-12 min-w-0 flex-1 rounded-full bg-cream px-5 text-lg text-ink placeholder:text-ink/60"
          />
          <button type="submit" disabled={status === "sending"} className="button bg-sun text-ink">
            {status === "sending" ? t.sending : t.submit}
          </button>
        </div>
      )}
      <p role="status" className="mt-3 min-h-7 text-lg font-semibold">
        {status === "done" && t.done}
        {status === "failed" && t.failed}
      </p>
    </form>
  );
}
