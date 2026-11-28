"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, profile } from "@/content/profile";
import Mark from "./Mark";

export default function Header() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [scroll, setScroll] = useState({ solid: false, hidden: false });
  const toggle = useRef<HTMLButtonElement>(null);
  // The menu belongs to the page it was opened on, so navigating closes it.
  const open = openOn === pathname;
  const light = ["/work", "/contact", "/about"].includes(pathname);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScroll({ solid: y > 24, hidden: y > last && y > 200 });
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const behind = [document.getElementById("main"), document.querySelector("footer")];
    behind.forEach((el) => el?.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => wide.matches && setOpenOn(null);
    window.addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => {
      behind.forEach((el) => el?.removeAttribute("inert"));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <>
      <header className="header text-fg" data-solid={scroll.solid && !open} data-hidden={scroll.hidden && !open} data-ink={light && !scroll.solid && !open}>
        <div className="wrap flex h-[4.75rem] items-center justify-between">
          <Link href="/" className="flex min-h-11 items-center gap-3" onClick={() => setOpenOn(null)}>
            <Mark />
            <span className="font-display text-lg font-semibold tracking-tight">{profile.name}</span>
          </Link>
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button
            ref={toggle}
            type="button"
            className="label -mr-2 min-h-11 cursor-pointer px-2 !text-current md:hidden"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? "Close ✕" : "Menu ＝"}
          </button>
        </div>
      </header>
      {open && (
        <nav id="menu" className="menu" aria-label="Menu">
          <ul>
            {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
              <li key={item.href} className="rule">
                <Link
                  href={item.href}
                  className="flex items-baseline gap-5 py-4"
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={() => setOpenOn(null)}
                >
                  <span className="label">0{i}</span>
                  <span className="font-display text-4xl font-semibold tracking-tight">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="label mt-8">{profile.location}</p>
        </nav>
      )}
    </>
  );
}
