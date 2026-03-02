"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, Phone } from "lucide-react";
import { NAV_LINKS, SITE, CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md shadow-md py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="section-container flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src="/escudo-chazon.png"
            alt="Escudo de Chazón"
            className="w-10 h-10 object-contain"
          />
          <div className="hidden sm:block">
            <p className={cn(
              "font-heading font-bold text-sm leading-tight transition-colors",
              scrolled ? "text-primary-500" : "text-white"
            )}>
              {SITE.name}
            </p>
            <p className={cn(
              "text-xs leading-tight transition-colors",
              scrolled ? "text-neutral-500" : "text-white/70"
            )}>
              Córdoba, Argentina
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-4 py-2 rounded-lg font-heading font-medium text-sm transition-all duration-200",
                scrolled
                  ? "text-neutral-700 hover:text-primary-500 hover:bg-primary-50 dark:text-neutral-300"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              )}
            >
              {link.label}
            </Link>
          ))}

          <a
            href={`tel:${CONTACT.phone}`}
            className={cn(
              "ml-2 p-2 rounded-lg transition-all duration-200",
              scrolled
                ? "text-neutral-500 hover:text-primary-500 hover:bg-primary-50"
                : "text-white/70 hover:text-white hover:bg-white/10"
            )}
            aria-label="Teléfono"
          >
            <Phone size={18} />
          </a>

          <button
            onClick={toggleDark}
            className={cn(
              "p-2 rounded-lg transition-all duration-200",
              scrolled
                ? "text-neutral-500 hover:text-primary-500 hover:bg-primary-50"
                : "text-white/70 hover:text-white hover:bg-white/10"
            )}
            aria-label="Cambiar tema"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={cn(
            "md:hidden p-2 rounded-lg transition-colors",
            scrolled ? "text-neutral-700" : "text-white"
          )}
          aria-label="Menú"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 bg-white dark:bg-neutral-900",
          menuOpen ? "max-h-96 border-t border-neutral-200 dark:border-neutral-700" : "max-h-0"
        )}
      >
        <nav className="section-container py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 rounded-lg font-heading font-medium text-neutral-700 dark:text-neutral-300 hover:bg-primary-50 hover:text-primary-500 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 px-4 pt-2 border-t border-neutral-100 dark:border-neutral-800 mt-2">
            <a href={`tel:${CONTACT.phone}`} className="btn-ghost flex-1 justify-center">
              <Phone size={16} /> Llamar
            </a>
            <button onClick={toggleDark} className="btn-ghost">
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
