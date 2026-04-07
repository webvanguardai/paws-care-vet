"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
            Get in Touch
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-forest mb-4">
            Book Your Visit
          </h2>
          <p className="text-forest/60 max-w-2xl mx-auto text-lg">
            Ready to give your pet the care they deserve? Send us a message or
            reach out on WhatsApp.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              action="https://formspree.io/f/xpwzgkqd"
              method="POST"
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-forest mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white border border-forest/10 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-forest mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-forest/10 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors"
                    placeholder="+971 50 123 4567"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-forest mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white border border-forest/10 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-medium text-forest mb-2"
                >
                  Service Needed
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-forest/10 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors"
                >
                  <option value="">Select a service</option>
                  <option value="checkup">General Checkup</option>
                  <option value="vaccination">Vaccination</option>
                  <option value="surgery">Surgery Consultation</option>
                  <option value="dental">Dental Care</option>
                  <option value="emergency">Emergency</option>
                  <option value="grooming">Grooming</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-forest mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-forest/10 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors resize-none"
                  placeholder="Tell us about your pet and how we can help..."
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="bg-forest hover:bg-forest-light text-cream px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-colors"
                >
                  Send Message
                </button>
                <a
                  href="https://wa.me/971585324519?text=Hello!%20I%27d%20like%20to%20book%20an%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-forest/20 text-forest hover:bg-forest/5 px-8 py-4 rounded-full font-semibold text-sm tracking-wide transition-colors text-center"
                >
                  Chat on WhatsApp Instead
                </a>
              </div>
            </form>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden h-[400px] lg:h-full min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14440.813101984776!2d55.2308!3d25.2048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sJumeirah%20-%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Paws & Care Veterinary Clinic Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
