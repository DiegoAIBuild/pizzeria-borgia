"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site.config";

export function Hero() {
  const { hero, name, tagline, description } = siteConfig;

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src={hero.image}
        alt={`${name} — ${tagline}`}
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
        >
          {name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="mt-4 text-xl font-medium text-white/90 sm:text-2xl"
        >
          {tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-base text-white/75 sm:text-lg"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
          className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Link
            href={hero.cta.href}
            className="cursor-pointer rounded-full bg-primary px-8 py-3 text-base font-semibold text-white transition-colors duration-200 hover:bg-primary-light"
          >
            {hero.cta.label}
          </Link>
          <Link
            href={hero.ctaSecondary.href}
            className="cursor-pointer rounded-full border-2 border-white/60 px-8 py-3 text-base font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
          >
            {hero.ctaSecondary.label}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 inline-flex items-center gap-2 text-sm text-white/80"
        >
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-accent text-accent"
              />
            ))}
          </div>
          <span>
            {hero.rating}/5 sur Google · {hero.reviewCount} avis
          </span>
        </motion.div>
      </div>
    </section>
  );
}
