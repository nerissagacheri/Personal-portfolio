/**
 * Single source of truth for personal details.
 * Everything here was taken from existing files, public repositories or the brief.
 * Add a channel (for example LinkedIn) only once it is real.
 */
export const profile = {
  name: "Nerissa Gacheri",
  nickname: "Nega",
  location: "Nairobi, Kenya",
  timeZone: "Africa/Nairobi",
  role: "Software developer, engineering her way to software engineer",
  summary:
    "Computer Science student and full-stack developer in Kenya, building products and learning the systems underneath them.",
  email: "nerissagacheri@gmail.com",
  github: { handle: "nerissagacheri", url: "https://github.com/nerissagacheri" },
} as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const nav = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/engineering", label: "Engineering" },
  { href: "/vision", label: "Vision" },
  { href: "/contact", label: "Contact" },
] as const;
