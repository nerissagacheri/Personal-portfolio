"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";

const topics = ["An opportunity or role", "A project to build", "Collaboration", "Just saying hello"];

/** Composes a real email in the visitor's own mail app. Nothing is sent or stored by this site. */
export default function ContactForm() {
  const [notice, setNotice] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name")).trim();
    const topic = String(data.get("topic"));
    const message = String(data.get("message")).trim();
    const subject = encodeURIComponent(`${topic}, from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setNotice("Your email app should open with the draft ready. If nothing happens, copy the address and write to me directly.");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setNotice("Email address copied.");
    } catch {
      setNotice(`Copying is blocked here. The address is ${profile.email}`);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-8">
      <label className="field">
        <span className="label">Your name</span>
        <input name="name" required autoComplete="name" maxLength={80} pattern=".*\S.*" />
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
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-solid">
          Open draft in email
        </button>
        <button type="button" className="btn" onClick={copy}>
          Copy address
        </button>
      </div>
      <p role="status" className="min-h-6 text-accent">
        {notice}
      </p>
      <p className="label">This form opens your own email app. This site does not collect or store anything.</p>
    </form>
  );
}
