"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Send } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const body = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      body.append(key, String(value));
    }

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!res.ok) {
        throw new Error(`Unexpected response (${res.status})`);
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Something went wrong sending your note. Please try again in a moment."
      );
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-tungsten/40 bg-surface p-8 md:p-10"
      >
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-tungsten/40 text-tungsten">
          <Check className="h-4 w-4" />
        </div>
        <h2 className="font-serif text-3xl font-light text-ivory">
          Note Received
        </h2>
        <p className="mt-3 text-sm font-light leading-relaxed text-ivory/75">
          Thank you for reaching out. I&rsquo;ll read your message and get back
          to you soon.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-mono text-[10px] tracking-[0.24em] uppercase text-tungsten transition-opacity hover:opacity-80"
        >
          Send another note
        </button>
      </motion.div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      onSubmit={handleSubmit}
      className="space-y-6 border border-hairline bg-surface/60 p-7 md:p-10"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don&rsquo;t fill this out: <input name="bot-field" />
        </label>
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="block font-mono text-[10px] tracking-[0.24em] uppercase text-muted"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="w-full border border-hairline bg-obsidian px-4 py-3 text-sm font-light text-ivory placeholder:text-muted/50 focus:border-tungsten focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block font-mono text-[10px] tracking-[0.24em] uppercase text-muted"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full border border-hairline bg-obsidian px-4 py-3 text-sm font-light text-ivory placeholder:text-muted/50 focus:border-tungsten focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="subject"
          className="block font-mono text-[10px] tracking-[0.24em] uppercase text-muted"
        >
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="Say hello, collaboration, or film/photo conversation"
          className="w-full border border-hairline bg-obsidian px-4 py-3 text-sm font-light text-ivory placeholder:text-muted/50 focus:border-tungsten focus:outline-none"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="message"
          className="block font-mono text-[10px] tracking-[0.24em] uppercase text-muted"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Write your note here..."
          className="w-full resize-y border border-hairline bg-obsidian px-4 py-3 text-sm font-light leading-relaxed text-ivory placeholder:text-muted/50 focus:border-tungsten focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p className="font-mono text-xs text-red-400">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-3 border border-ivory/25 bg-obsidian px-6 py-3.5 font-mono text-[11px] tracking-[0.24em] uppercase text-ivory transition-all duration-300 hover:border-tungsten hover:text-tungsten disabled:opacity-50"
      >
        <span>{status === "submitting" ? "Sending..." : "Send Note"}</span>
        <Send className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}
