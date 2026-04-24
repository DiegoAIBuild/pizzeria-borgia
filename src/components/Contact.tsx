"use client";

import { MapPin, Phone, Clock, Car, Train } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site.config";

export function Contact() {
  const { contact, hours } = siteConfig;

  return (
    <section id="contact" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center font-heading text-3xl font-bold text-text sm:text-4xl"
        >
          Nous trouver
        </motion.h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-text">Adresse</p>
                <p className="text-text-muted">{contact.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-text">Téléphone</p>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="cursor-pointer text-text-muted transition-colors duration-200 hover:text-primary"
                >
                  {contact.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-text">Horaires</p>
                <p className="text-text-muted">{hours.label}</p>
                <p className="text-sm text-primary">{hours.closed}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Car className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-text-muted">{contact.parking}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Train className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-text-muted">{contact.transport}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-3"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <iframe
                src={contact.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Carte — ${siteConfig.name}`}
              />
            </div>
            <a
              href={contact.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:bg-primary hover:text-white"
            >
              <MapPin className="h-4 w-4" />
              Ouvrir dans Google Maps
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
