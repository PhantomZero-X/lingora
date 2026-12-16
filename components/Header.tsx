"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icons";

const NAV = [
  { href: "/", label: "Home", prefix: false },
  { href: "/learn/japanese", label: "Japanese", prefix: false },
  { href: "/learn/english", label: "English", prefix: false },
  { href: "/learn/mandarin", label: "Mandarin", prefix: false },
  { href: "/learn/italian", label: "Italian", prefix: false },
  { href: "/flashcards", label: "Flashcards", prefix: true },
  { href: "/quiz", label: "Quiz", prefix: true },
  { href: "/phrasebook", label: "Phrasebook", prefix: true },
  { href: "/progress", label: "Progress", prefix: true },
];

const BOTTOM_NAV = [
  { href: "/", label: "Home", icon: "home", active: (p: string) => p === "/" },
  {
    href: "/#languages",
    label: "Learn",
    icon: "compass",
    active: (p: string) => p.startsWith("/learn"),
  },
  {
    href: "/flashcards",
    label: "Cards",
    icon: "cards",
    active: (p: string) => p.startsWith("/flashcards"),
  },
  {
    href: "/quiz",
    label: "Quiz",
    icon: "target",
    active: (p: string) => p.startsWith("/quiz"),
  },
  {
    href: "/progress",
    label: "Progress",
    icon: "chart",
    active: (p: string) => p.startsWith("/progress"),
  },
] as const;

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("lingora:theme", next);
    } catch {
      // ignore
    }
    setDark(!dark);
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="logo" aria-label="Lingora home">
            <span className="logo-mark" aria-hidden="true">L</span>
            Lingora
          </Link>
          <nav className="main-nav" aria-label="Main">
            {NAV.map((item) => {
              const active = item.prefix
                ? pathname.startsWith(item.href)
                : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "active" : undefined}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}
          </button>
        </div>
      </header>
      <nav className="bottom-nav" aria-label="Primary">
        {BOTTOM_NAV.map((item) => {
          const active = item.active(pathname);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={active ? "active" : undefined}
              aria-current={active ? "page" : undefined}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
