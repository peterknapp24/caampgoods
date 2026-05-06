"use client";

import { useState } from "react";
import clsx from "clsx";

type Props = {
  variant?: "footer" | "section";
};

export function NewsletterForm({ variant = "footer" }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState<string>("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const formData = new FormData(event.currentTarget);
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error || "Something went wrong.");
        return;
      }
      setStatus("ok");
      setMessage("Subscribed.");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
      setMessage("Network error.");
    }
  }

  const isSection = variant === "section";

  return (
    <form
      onSubmit={onSubmit}
      className={clsx(
        "flex w-full flex-col gap-3",
        isSection && "max-w-md",
      )}
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          name="name"
          type="text"
          required
          autoComplete="given-name"
          placeholder="Name"
          className="flex-1 border border-ink/30 bg-transparent px-3 py-2 font-mono text-sm uppercase tracking-[0.1em] text-ink placeholder:text-ink-soft focus:border-ink focus:outline-none"
        />
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email"
          className="flex-1 border border-ink/30 bg-transparent px-3 py-2 font-mono text-sm uppercase tracking-[0.1em] text-ink placeholder:text-ink-soft focus:border-ink focus:outline-none"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="self-start border border-ink bg-ink px-5 py-2 font-mono text-xs uppercase tracking-[0.2em] text-fog transition-colors hover:bg-saddle hover:border-saddle disabled:opacity-50"
      >
        {status === "loading" ? "Subscribing…" : "Subscribe"}
      </button>
      {status !== "idle" && status !== "loading" && (
        <p
          className={clsx(
            "font-mono text-xs uppercase tracking-[0.15em]",
            status === "ok" ? "text-saddle" : "text-ink-soft",
          )}
        >
          {message}
        </p>
      )}
    </form>
  );
}
