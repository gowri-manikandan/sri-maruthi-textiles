"use client";

import { useId, useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import { contact, whatsappHref } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "failed";

/**
 * Short enquiry form: name, phone, what do you need.
 *
 * Posts to the existing /api/enquiry route (which emails the enquiry). That
 * route answers 503 until the Resend variables are configured, and may fail
 * for other reasons, so on any failure the visitor is offered the same
 * message pre-filled on WhatsApp instead. Nothing is ever silently lost.
 */
export default function ContactForm({ t }: { t: Dictionary["contact"]["form"] }) {
  const id = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const waText = `Hello Sri Maruthi Textiles, I am ${name.trim()}.\nI need: ${need.trim()}\nCall or WhatsApp me on ${phone.trim()}`;

  function validate(): string | null {
    if (!name.trim()) return t.needName;
    if (phone.replace(/\D/g, "").length < 8) return t.needPhone;
    if (!need.trim()) return t.needNeed;
    return null;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    /* The spam trap below; people leave it empty because they never see it. */
    const website = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          requirement: need,
          message: need,
          website,
        }),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex flex-col gap-4 rounded-panel bg-white p-9 text-text"
      >
        <h3 className="font-serif m-0 text-[26px] font-medium text-ink">{t.heading}</h3>
        <p className="m-0">{t.sent}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="reveal flex flex-col gap-[18px] rounded-panel bg-white p-9 text-text"
    >
      <h3 className="font-serif m-0 text-[26px] font-medium text-ink">{t.heading}</h3>

      {/* Spam trap: off-screen and skipped by keyboard and screen readers, so
          only bots fill it in. app/api/enquiry drops anything that has it. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />

      <label htmlFor={`${id}-name`} className="flex flex-col gap-1.5 text-sm font-semibold">
        {t.name}
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          autoComplete="name"
          className="field"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label htmlFor={`${id}-phone`} className="flex flex-col gap-1.5 text-sm font-semibold">
        {t.phone}
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className="field"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </label>

      <label htmlFor={`${id}-need`} className="flex flex-col gap-1.5 text-sm font-semibold">
        {t.need}
        <textarea
          id={`${id}-need`}
          name="need"
          rows={3}
          placeholder={t.needPlaceholder}
          className="field resize-y"
          value={need}
          onChange={(e) => setNeed(e.target.value)}
        />
      </label>

      {error && (
        <p role="alert" className="m-0 text-sm font-medium text-error">
          {error}
        </p>
      )}

      {status === "failed" && (
        <p role="alert" className="m-0 flex flex-wrap items-center gap-x-2 text-sm text-text">
          <span>{t.failed}</span>
          <a
            href={whatsappHref(contact.whatsapp.e164, waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gold underline"
          >
            {t.fallback}
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-gold min-h-[50px] disabled:opacity-70"
      >
        {status === "sending" ? t.sending : t.send}
      </button>
      <span className="text-[13px] text-muted">{t.note}</span>
    </form>
  );
}
