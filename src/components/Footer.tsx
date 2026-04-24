import Link from "next/link";
import { siteConfig } from "@/lib/site.config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-text py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 text-center lg:flex-row lg:justify-between lg:text-left">
        <div>
          <p className="font-heading text-xl font-bold">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-white/60">
            {siteConfig.contact.address}
          </p>
        </div>

        <nav className="flex gap-6 text-sm text-white/70">
          <Link href="/" className="cursor-pointer transition-colors duration-200 hover:text-white">
            Accueil
          </Link>
          <Link href="/carte" className="cursor-pointer transition-colors duration-200 hover:text-white">
            La Carte
          </Link>
          <Link href="/reservation" className="cursor-pointer transition-colors duration-200 hover:text-white">
            Réservation
          </Link>
        </nav>

        <div className="flex gap-4">
          {siteConfig.social.instagram && (
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer text-sm text-white/70 transition-colors duration-200 hover:text-white"
              aria-label="Instagram"
            >
              Instagram
            </a>
          )}
          {siteConfig.social.facebook && (
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer text-sm text-white/70 transition-colors duration-200 hover:text-white"
              aria-label="Facebook"
            >
              Facebook
            </a>
          )}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 px-4 pt-6 text-center text-xs text-white/40">
        &copy; {year} {siteConfig.name}. Tous droits réservés.
      </div>
    </footer>
  );
}
