"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "2,000+", label: "Pets Treated" },
  { value: "9+", label: "Years of Excellence" },
  { value: "24/7", label: "Emergency Care" },
  { value: "5★", label: "Google Rated" },
];

export default function Stats() {
  return (
    <section className="py-20 bg-forest">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream">
            Why Pet Owners Choose Us
          </h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-heading text-4xl md:text-5xl font-bold text-gold mb-2">
                {stat.value}
              </p>
              <p className="text-cream/70 text-sm font-medium tracking-wide uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
