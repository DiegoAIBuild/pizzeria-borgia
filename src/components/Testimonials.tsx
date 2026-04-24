"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site.config";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-background-alt py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center font-heading text-3xl font-bold text-text sm:text-4xl"
        >
          Ce que disent nos clients
        </motion.h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.testimonials.map((t, i) => (
            <motion.blockquote
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-background p-6"
            >
              <div className="mb-3 flex">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-base leading-relaxed text-text-muted">
                &ldquo;{t.text}&rdquo;
              </p>
              <footer className="mt-4">
                <p className="font-semibold text-text">{t.author}</p>
                <p className="text-sm text-text-muted">{t.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
