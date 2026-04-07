"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "General Checkups",
    description:
      "Comprehensive wellness exams to keep your pet healthy and happy at every stage of life.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
  },
  {
    title: "Vaccinations",
    description:
      "Complete vaccination programs tailored to your pet's needs, ensuring long-term immunity.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M19 14l-7-7m0 0l-1.5 1.5M12 7l1.5-1.5M8.5 10.5L7 12m0 0l-2 2m2-2l2 2m6.5-8.5L17 4m0 0l2-2m-2 2l-2-2" />
      </svg>
    ),
  },
  {
    title: "Surgery",
    description:
      "State-of-the-art surgical facilities with experienced surgeons for routine and complex procedures.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: "Dental Care",
    description:
      "Professional dental cleaning and treatment to maintain your pet's oral health and fresh breath.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 4c1 0 2 .5 2.5 1.5S15 10 15 12s-.5 3-1 4-1 2.5-2 2.5-1.5-1.5-2-2.5-.5-2-1-4 .5-3 1-4S11 6 12 6z" />
      </svg>
    ),
  },
  {
    title: "Emergency 24h",
    description:
      "Round-the-clock emergency services because we know emergencies don't follow a schedule.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: "Grooming",
    description:
      "Premium grooming services to keep your pet looking and feeling their absolute best.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
            What We Offer
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-forest mb-4">
            Our Services
          </h2>
          <p className="text-forest/60 max-w-2xl mx-auto text-lg">
            Comprehensive veterinary care under one roof — from routine checkups
            to emergency surgery.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group p-8 rounded-2xl bg-cream hover:bg-forest transition-all duration-300 cursor-default"
            >
              <div className="text-forest group-hover:text-gold mb-6 transition-colors">
                {service.icon}
              </div>
              <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-cream transition-colors">
                {service.title}
              </h3>
              <p className="text-forest/60 group-hover:text-cream/70 transition-colors leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
