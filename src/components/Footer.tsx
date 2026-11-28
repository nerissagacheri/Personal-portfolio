import Link from "next/link";
import { nav, profile } from "@/content/profile";
import Signature from "./Signature";

export default function Footer() {
  return (
    <footer className="t-ink">
      <div className="wrap pb-6 pt-8">
        <div className="rule flex flex-wrap items-center justify-between gap-x-10 gap-y-4 pt-6">
          <div className="flex items-center gap-5">
            <p className="font-display text-3xl font-extrabold uppercase leading-none [font-stretch:75%]">
              Still <span className="em">becoming.</span>
            </p>
            <Signature className="w-20 text-accent" />
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-1.5 text-base hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-10 gap-y-2">
          <span className="label">© 2026 {profile.name}</span>
          <p className="flex flex-wrap gap-x-6 text-base">
            <a href={`mailto:${profile.email}`} className="link inline-block break-all py-1.5">
              {profile.email}
            </a>
            <a href={profile.github.url} className="link inline-block py-1.5" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
