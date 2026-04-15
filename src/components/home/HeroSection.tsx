"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import { RESTAURANT_NAME, RESTAURANT_TAGLINE, RESTAURANT_SUBTITLE } from "@/constants";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/butter-chicken-hero.jpg"
          alt={`${RESTAURANT_NAME} - Signature Butter Chicken`}
          fill
          className="object-cover object-center animate-hero-zoom"
          priority
          sizes="100vw"
        />
        {/* Layered overlay: dark gradient + subtle gold vignette for warmth & legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/85 via-dark/75 to-background" />
        <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-auto text-background"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            d="M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,218.7C672,213,768,171,864,165.3C960,160,1056,192,1152,197.3C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Image
              src="/images/logo.png"
              alt={`${RESTAURANT_NAME} Logo`}
              width={200}
              height={120}
              className="w-auto h-24 sm:h-32 md:h-36"
              priority
            />
          </div>

          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream mb-4 tracking-tight">
            {RESTAURANT_NAME.split(" ").map((word, i) => (
              <span key={i} className={i === 1 ? "text-gold" : ""}>
                {word}{" "}
              </span>
            ))}
          </h1>

          <p className="text-lg sm:text-xl text-gold/90 tracking-[0.2em] uppercase mb-4">
            {RESTAURANT_TAGLINE}
          </p>

          <p className="text-base sm:text-lg text-cream/60 italic tracking-wide mb-8">
            {RESTAURANT_SUBTITLE}
          </p>

          <p className="text-base sm:text-lg text-cream/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Nestled in the heart of Galway, we bring you the rich flavours of the
            Himalayas — from aromatic curries to sizzling tandoori, every dish is
            crafted with love and tradition.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/menu"
              className="group inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-dark font-semibold px-8 py-4 rounded-lg text-base transition-all hover:shadow-lg hover:shadow-gold/20"
            >
              View Menu
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 border-2 border-gold/50 hover:border-gold text-gold hover:text-gold-light px-8 py-4 rounded-lg text-base font-semibold transition-all"
            >
              <CalendarDays size={18} />
              Reserve a Table
            </Link>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 border-2 border-cream/30 hover:border-cream/60 text-cream/80 hover:text-cream px-8 py-4 rounded-lg text-base font-semibold transition-all"
            >
              Order Online
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12"
        >
          <span className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 text-gold px-6 py-2 rounded-full text-sm font-medium">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            Opening May 2026 in Galway
          </span>
        </motion.div>
      </div>
    </section>
  );
}
