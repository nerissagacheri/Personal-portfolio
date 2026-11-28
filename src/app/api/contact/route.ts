import nodemailer from "nodemailer";
import { profile } from "@/content/profile";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const PER_WINDOW = 5;
/** Best-effort limit per server instance, enough to slow down simple abuse. */
const recent = new Map<string, number[]>();

function limited(key: string) {
  const now = Date.now();
  const times = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= PER_WINDOW) return true;
  if (recent.size > 1000) recent.clear();
  recent.set(key, [...times, now]);
  return false;
}

const reply = (status: number, error?: string) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status });

/** Single-line fields must not be able to add mail headers. */
const line = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

export async function POST(request: Request) {
  // Only this site's own pages may submit.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return reply(403, "forbidden");

  let data: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 10_000) return reply(413, "too-long");
    data = JSON.parse(text) ?? {};
  } catch {
    return reply(400, "invalid");
  }

  // A hidden field that people never see. Automated senders tend to fill it in.
  if (line(data.website, 200)) return reply(200);

  const name = line(data.name, 80);
  const email = line(data.email, 254);
  const topic = line(data.topic, 80);
  const message = typeof data.message === "string" ? data.message.trim().slice(0, 1500) : "";
  if (!name || !message || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) return reply(400, "invalid");

  const user = process.env.GMAIL_USER || profile.email;
  // Google shows app passwords in groups of four; the spaces are not part of it.
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  const smtpUrl = process.env.SMTP_URL;
  if (!pass && !smtpUrl) return reply(503, "not-configured");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return reply(429, "too-many");

  try {
    const transport = smtpUrl
      ? nodemailer.createTransport(smtpUrl)
      : nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await transport.sendMail({
      from: { name: "Portfolio contact form", address: user },
      to: profile.email,
      replyTo: { name, address: email },
      subject: `${topic || "Message"}, from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    });
    return reply(200);
  } catch (error) {
    // The reason is logged for the site owner; visitors only learn that it failed.
    console.error("Contact form could not send:", error instanceof Error ? error.message : error);
    return reply(502, "send-failed");
  }
}
