import Link from "next/link";
import { nav, profile } from "@/content/profile";
import Signature from "./Signature";

export default function Footer() {
  return (
    <footer className="t-ink" data-src="components/Footer.tsx">
      <div className="wrap pb-24 pt-20">
        <p className="display shout font-display">
          Still <span className="em">becoming.</span>
        </p>
        <div className="mt-14 grid gap-12 md:grid-cols-[1fr_auto_auto] md:items-end md:gap-20">
          <Signature className="w-64 text-accent" />
          <nav aria-label="Footer">
            <p className="label mb-3">Explore</p>
            <ul className="grid grid-cols-2 gap-x-10 md:grid-cols-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-1.5 hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="label mb-3">Reach me</p>
            <p>
              <a href={`mailto:${profile.email}`} className="link inline-block break-all py-1.5">
                {profile.email}
              </a>
            </p>
            <p>
              <a href={profile.github.url} className="link inline-block py-1.5" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </p>
          </div>
        </div>
        <div className="label rule mt-16 flex flex-wrap justify-between gap-3 pt-6">
          <span>© 2026 {profile.name}</span>
          <span>Built with AI assistance (Claude Code). Press Alt + X to look underneath.</span>
          <span>An evolving mind · An engineering journey · A world of possibilities</span>
        </div>
      </div>
    </footer>
  );
}
