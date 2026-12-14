"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MandiriLogoMark } from "@/components/MandiriSvg";
import { useContactModal } from "@/components/ContactModal";
import { SITE_NAVIGATION_ITEMS } from "@/lib/seo";

const navLinks = [
  { name: "Home", href: "/" },
  ...SITE_NAVIGATION_ITEMS.map((item) => ({ name: item.name, href: item.href })),
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openModal } = useContactModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#E5E5E5] transition-all duration-200 ${
        scrolled ? "bg-white/95 shadow-sm backdrop-blur-md" : "bg-white"
      }`}
    >
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-16">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 focus:outline-none">
          <MandiriLogoMark className="h-11 w-11 shrink-0" />
          <div className="leading-tight">
            <span className="block text-[18px] font-semibold tracking-tight text-[#2D2D2D]">
              Mandiri Pribumi
            </span>
            <span className="block text-[12px] font-normal text-[#666666]">
              Tour &amp; Travel
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-12 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[15px] transition-colors ${
                  active
                    ? "font-semibold text-[#111111]"
                    : "font-normal text-[#444444] hover:text-[#111111]"
                }`}
              >
                {item.name}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#FE4445]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            type="button"
            onClick={() => openModal()}
            className="cursor-pointer rounded-full bg-[#FE4445] px-7 py-2.5 text-[14px] font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E63738] hover:shadow-md active:scale-95"
          >
            Book a Trip
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E5] md:hidden"
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 bg-[#111111]" />
            <span className="block h-0.5 w-5 bg-[#111111]" />
            <span className="block h-0.5 w-5 bg-[#111111]" />
          </div>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-[#E5E5E5] bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-2 text-[15px] ${
                    active ? "font-semibold text-[#FE4445]" : "text-[#333333]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openModal();
              }}
              className="mt-2 w-full rounded-full bg-[#FE4445] py-3 text-[14px] font-medium text-white"
            >
              Book a Trip
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
