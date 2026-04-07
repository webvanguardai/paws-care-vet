"use client";

export default function Footer() {
  return (
    <footer className="bg-forest-dark py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <svg
                width="32"
                height="32"
                viewBox="0 0 36 36"
                fill="none"
                className="text-gold"
              >
                <circle cx="10" cy="8" r="4" fill="currentColor" />
                <circle cx="26" cy="8" r="4" fill="currentColor" />
                <circle cx="5" cy="18" r="3.5" fill="currentColor" />
                <circle cx="31" cy="18" r="3.5" fill="currentColor" />
                <ellipse cx="18" cy="24" rx="9" ry="8" fill="currentColor" />
              </svg>
              <span className="font-heading text-xl font-bold text-cream">
                Paws & Care
              </span>
            </div>
            <p className="text-cream/50 max-w-sm leading-relaxed">
              Premium veterinary care in the heart of Jumeirah, Dubai. Where
              every pet feels at home.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-cream mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { href: "#services", label: "Services" },
                { href: "#about", label: "About Us" },
                { href: "#testimonials", label: "Testimonials" },
                { href: "#contact", label: "Book Appointment" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/50 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-cream mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-cream/50">
              <li>Villa 42, Jumeirah Beach Road</li>
              <li>Dubai, UAE</li>
              <li>
                <a
                  href="tel:+971585324519"
                  className="hover:text-gold transition-colors"
                >
                  +971 58 532 4519
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@pawsandcare.ae"
                  className="hover:text-gold transition-colors"
                >
                  info@pawsandcare.ae
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/971585324519"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/30 text-sm">
            © {new Date().getFullYear()} Paws & Care Veterinary Clinic. All
            rights reserved.
          </p>
          <p className="text-cream/30 text-sm">
            Website by{" "}
            <a
              href="https://webvanguard.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/60 hover:text-gold transition-colors"
            >
              Web Vanguard
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
