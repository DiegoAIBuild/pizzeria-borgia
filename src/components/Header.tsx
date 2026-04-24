"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site.config";

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "La Carte", href: "/carte" },
  { label: "Réservation", href: "/reservation" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background-alt/90 backdrop-blur-md border-b border-border">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="font-heading text-xl font-bold text-primary">
          {siteConfig.name}
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="cursor-pointer text-sm font-medium text-text-muted transition-colors duration-200 hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-light"
          >
            <Phone className="h-4 w-4" />
            {siteConfig.contact.phone}
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="cursor-pointer md:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-background-alt px-4 pb-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block cursor-pointer py-3 text-base font-medium text-text-muted transition-colors duration-200 hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
            className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" />
            {siteConfig.contact.phone}
          </a>
        </div>
      )}
    </header>
  );
}
