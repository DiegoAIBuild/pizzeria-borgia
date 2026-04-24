import type { Metadata } from "next";
import { siteConfig } from "@/lib/site.config";

export const metadata: Metadata = {
  title: `Réservation | ${siteConfig.name}`,
  description: `Réservez votre table chez ${siteConfig.name}, ${siteConfig.contact.address}. ${siteConfig.hours.label}.`,
};

export default function ReservationPage() {
  return (
    <div className="pt-20">
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-4 lg:px-8">
          <h1 className="text-center font-heading text-4xl font-bold text-text sm:text-5xl">
            Réserver une table
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-center text-text-muted">
            {siteConfig.hours.label} · {siteConfig.hours.closed}
          </p>

          <form className="mt-10 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text">
                  Nom
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="mt-1 w-full rounded-lg border border-border bg-background-alt px-4 py-3 text-text placeholder:text-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-text">
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="mt-1 w-full rounded-lg border border-border bg-background-alt px-4 py-3 text-text placeholder:text-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  placeholder="06 XX XX XX XX"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-text">
                  Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  className="mt-1 w-full rounded-lg border border-border bg-background-alt px-4 py-3 text-text focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-text">
                  Heure
                </label>
                <select
                  id="time"
                  name="time"
                  required
                  className="mt-1 w-full rounded-lg border border-border bg-background-alt px-4 py-3 text-text focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                >
                  <option value="">Choisir un créneau</option>
                  <optgroup label="Déjeuner">
                    <option value="12:00">12h00</option>
                    <option value="12:15">12h15</option>
                    <option value="12:30">12h30</option>
                    <option value="12:45">12h45</option>
                    <option value="13:00">13h00</option>
                    <option value="13:15">13h15</option>
                    <option value="13:30">13h30</option>
                  </optgroup>
                  <optgroup label="Dîner">
                    <option value="19:00">19h00</option>
                    <option value="19:15">19h15</option>
                    <option value="19:30">19h30</option>
                    <option value="19:45">19h45</option>
                    <option value="20:00">20h00</option>
                    <option value="20:15">20h15</option>
                    <option value="20:30">20h30</option>
                    <option value="20:45">20h45</option>
                    <option value="21:00">21h00</option>
                    <option value="21:15">21h15</option>
                    <option value="21:30">21h30</option>
                  </optgroup>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="guests" className="block text-sm font-medium text-text">
                Nombre de personnes
              </label>
              <select
                id="guests"
                name="guests"
                required
                className="mt-1 w-full rounded-lg border border-border bg-background-alt px-4 py-3 text-text focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "personne" : "personnes"}
                  </option>
                ))}
                <option value="more">Plus de 10 (nous contacter)</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-text">
                Message (optionnel)
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                className="mt-1 w-full rounded-lg border border-border bg-background-alt px-4 py-3 text-text placeholder:text-text-muted/50 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                placeholder="Allergies, occasion spéciale, demande particulière..."
              />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-primary px-8 py-4 text-base font-semibold text-white transition-colors duration-200 hover:bg-primary-light focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 focus:outline-none"
            >
              Envoyer ma demande de réservation
            </button>

            <p className="text-center text-sm text-text-muted">
              Vous pouvez aussi nous appeler directement au{" "}
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="cursor-pointer font-medium text-primary hover:underline"
              >
                {siteConfig.contact.phone}
              </a>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
