import Link from "next/link";

import Navbar from "./Navbar";
import ThemeToggle from "./ThemeToggle";

const socials = [
  { href: "https://github.com/luke-jodice", label: "GitHub" },
  { href: "https://www.linkedin.com/in/luke-jodice/", label: "LinkedIn" },
] as const;

export default function Header() {
  return (
    <header className="relative z-10 border-b border-line">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label="Luke Jodice, home"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink font-mono text-sm font-medium text-ground"
          >
            LJ
          </Link>
          <div className="flex flex-col">
            <Link
              href="/"
              className="text-[17px] leading-tight font-bold text-ink hover:text-accent"
            >
              Luke Jodice
            </Link>
            <ul className="flex gap-3 font-mono text-xs text-muted">
              {socials.map(({ href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-accent"
                  >
                    {label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Navbar />
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-[15px] font-medium text-ground transition-colors hover:bg-accent"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
