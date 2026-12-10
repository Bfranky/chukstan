"use client";

import { useState } from "react";
import { FARM_CONTACT } from "@/data/farmData";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Hatchery", href: "#hatchery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-[#133124] text-white/90 text-xs sm:text-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={FARM_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#F2A900] transition-colors"
            >
              <svg
                className="w-3.5 h-3.5 text-[#F2A900] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
              <span>{FARM_CONTACT.phoneDisplay}</span>
            </a>

            <a
              href={FARM_CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#F2A900] transition-colors"
            >
              <svg
                className="w-3.5 h-3.5 text-[#F2A900] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
              <span className="truncate">{FARM_CONTACT.email}</span>
            </a>
          </div>

          <div className="inline-flex items-center gap-1.5 text-white/85">
            <svg
              className="w-3.5 h-3.5 text-[#F2A900] shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
              />
            </svg>
            <span>{FARM_CONTACT.shortAddress}</span>
          </div>
        </div>
      </div>

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-[#1B4332] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F2A900] text-[#1A1A1A] font-heading font-extrabold text-lg tracking-tight">
              CZ
            </span>
            <div className="leading-tight">
              <span className="block font-heading font-bold text-base sm:text-lg text-white">
                Chukstan Zenox
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-[#F2A900] font-medium">
                Integrated Farm
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-white/90 hover:text-[#F2A900] transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 rounded-md bg-[#F2A900] text-[#1A1A1A] font-semibold text-sm hover:bg-[#D99600] transition-colors shadow-sm"
            >
              Order Now
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md border border-white/25 text-white hover:border-[#F2A900] hover:text-[#F2A900] transition-colors"
            >
              {menuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden bg-[#133124] border-t border-white/10 px-4 py-4 space-y-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center min-h-[44px] px-3 rounded-md text-white/95 hover:bg-white/10 hover:text-[#F2A900] font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center min-h-[44px] w-full rounded-md bg-[#F2A900] text-[#1A1A1A] font-semibold hover:bg-[#D99600] transition-colors"
            >
              Order Now
            </a>
          </div>
        )}
      </header>
    </>
  );
}
