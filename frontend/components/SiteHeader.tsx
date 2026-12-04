"use client";

import Link from "next/link";
import { useState } from "react";
import Image from 'next/image';

type SiteHeaderProps = {
  variant?: "overlay" | "standard";
};

export default function SiteHeader({ variant = "standard" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className={`site-header${variant === "overlay" ? " site-header-overlay" : ""}`}
      id="top"
    >
      <nav className="nav-shell" aria-label="Main navigation">
        <Link
          className="brand"
          href="/"
          aria-label="Sundaram Mutual home"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/blog/30_Years_logo.svg"
            alt="Sundaram Mutual Logo"
            width={160}
            height={48}
            priority
            className="img-fluid"
          />
        </Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/#categories">Mutual Funds</Link>
          <Link href="/#tools">Personal Finance</Link>
          <Link href="/#articles">Economy &amp; Policy</Link>
        </div>
        <Link
          className="nav-contact"
          href="mailto:hello@sundarammutual.com"
        >
          Get in touch
        </Link>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-navigation" id="mobile-navigation">
          <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/#categories" onClick={() => setMenuOpen(false)}>Mutual Funds</Link>
          <Link href="/#tools" onClick={() => setMenuOpen(false)}>Personal Finance</Link>
          <Link href="/#articles" onClick={() => setMenuOpen(false)}>Economy &amp; Policy</Link>
        </div>
      )}
    </header>
  );
}
