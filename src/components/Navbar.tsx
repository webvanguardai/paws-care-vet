"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-forest/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            className="text-forest"
          >
            <circle cx="10" cy="8" r="4" fill="currentColor" />
            <circle cx="26" cy="8" r="4" fill="currentColor" />
            <circle cx="5" cy="18" r="3.5" fill="currentColor" />
            <circle cx="31" cy="18" r="3.5" fill="currentColor" />
            <ellipse cx="18" cy="24" rx="9" ry="8" fill="currentColor" />
          </svg>
          <span className="font-heading text-xl font-bold text-forest">
            Paws & Care
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-forest/70 hover:text-forest transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/971585324519?text=Hello!%20I%27d%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-forest text-cream px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-forest-light transition-colors"
          >
            WhatsApp Us
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-forest"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream border-t border-forest/5 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-forest/70 hover:text-forest"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://wa.me/971585324519?text=Hello!%20I%27d%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-forest text-cream px-5 py-2.5 rounded-full text-sm font-semibold text-center hover:bg-forest-light transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
