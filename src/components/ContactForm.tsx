"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";

const topics = ["An opportunity or role", "A project to build", "Collaboration", "Just saying hello"];

type State = { kind: "idle" | "sending" | "sent" } | { kind: "failed"; reason: string; draft: string };

const REASONS: Record<string, string> = {
  invalid: "Please check your name, email address and message.",
  "too-many": "Several messages have just been sent from your connection. Please try again in a few minutes.",
};

/** Sends the message to Nerissa's inbox through this site's own server. */
export default function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [copied, setCopied] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form)) as Record<string, string>;
    // If sending fails, the same words can still go from the visitor's own mail app.
    const draft = `mailto:${profile.email}?subject=${encodeURIComponent(`${fields.topic}, from ${fields.name}`)}&body=${encodeURIComponent(`${fields.message}\n\n${fields.name}`)}`;
    setCopied("");
    setState({ kind: "sending" });
    let error = "send-failed";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(20_000),
      });
      if (response.ok) {
        form.reset();
        setState({ kind: "sent" });
        return;
      }
      error = (await response.json()).error ?? error;
    } catch {
      // Offline, timed out or an unreadable reply: treated as a failed send.
    }
    setState({
      kind: "failed",
      reason: REASONS[error] ?? "Your message could not be sent from here. Nothing you typed has been lost.",
      draft,
    });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("Email address copied.");
    } catch {
      setCopied(`Copying is blocked here. The address is ${profile.email}`);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-8">
      <label className="field">
        <span className="label">Your name</span>
        <input name="name" required autoComplete="name" maxLength={80} pattern=".*\S.*" />
      </label>
      <label className="field">
        <span className="label">Your email</span>
        <input name="email" type="email" required autoComplete="email" maxLength={254} />
      </label>
      <label className="field">
        <span className="label">What is it about?</span>
        <select name="topic" defaultValue={topics[0]}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span className="label">Your message</span>
        <textarea name="message" required rows={5} maxLength={1500} />
      </label>
      {/* Left empty by people; hidden from screen readers and the keyboard. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-999rem]" />
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-solid disabled:opacity-60" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <button type="button" className="btn" onClick={copy}>
          Copy address
        </button>
      </div>
      <div role="status" className="min-h-6 text-accent">
        {state.kind === "sent" && <p>Sent. Thank you, I will reply to the address you gave.</p>}
        {state.kind === "failed" && (
          <p>
            {state.reason}{" "}
            <a href={state.draft} className="link">
              Send it from your email app instead
            </a>
          </p>
        )}
        {copied && <p>{copied}</p>}
      </div>
      <p className="label">Your name, email and message are sent to my inbox so that I can reply.</p>
    </form>
  );
}
