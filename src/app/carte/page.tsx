import type { Metadata } from "next";
import { siteConfig } from "@/lib/site.config";

export const metadata: Metadata = {
  title: `La Carte | ${siteConfig.name}`,
  description: `Découvrez notre carte : pizzas artisanales, antipasti, desserts et boissons. ${siteConfig.name}, ${siteConfig.contact.city}.`,
};

export default function CartePage() {
  return (
    <div className="pt-20">
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <h1 className="text-center font-heading text-4xl font-bold text-text sm:text-5xl">
            La Carte
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-center text-text-muted">
            Tous nos produits sont frais et importés d&apos;Italie. Prix TTC, service compris.
          </p>

          <div className="mt-12 space-y-12">
            {siteConfig.menu.map((section) => (
              <div key={section.category}>
                <h2 className="border-b-2 border-primary/20 pb-2 font-heading text-2xl font-bold text-primary">
                  {section.category}
                </h2>
                <ul className="mt-4 divide-y divide-border">
                  {section.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-start justify-between gap-4 py-4"
                    >
                      <div>
                        <h3 className="font-semibold text-text">{item.name}</h3>
                        <p className="mt-1 text-sm text-text-muted">
                          {item.description}
                        </p>
                      </div>
                      <span className="shrink-0 font-heading text-lg font-bold text-primary">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
