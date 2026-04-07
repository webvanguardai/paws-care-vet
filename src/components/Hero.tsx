"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=1920&q=80"
          alt="Veterinarian caring for a dog"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/80 via-forest/60 to-forest/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="text-gold font-medium text-sm tracking-widest uppercase mb-4">
            Premium Veterinary Care in Dubai
          </p>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-6">
            Where Every Pet
            <br />
            <span className="text-gold">Feels at Home</span>
          </h1>
          <p className="text-cream/80 text-lg md:text-xl mb-10 max-w-xl">
            Compassionate, world-class veterinary care in the heart of Jumeirah.
            Your pet deserves nothing less.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="bg-gold hover:bg-gold-dark text-forest-dark px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-colors"
            >
              Book Appointment
            </a>
            <a
              href="https://wa.me/971585324519?text=Hello!%20I%27d%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-cream/30 text-cream hover:bg-cream/10 px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FAF7F2" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
