"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Al Maktoum",
    pet: "Max — Golden Retriever",
    text: "Paws & Care saved Max's life during an emergency at 2 AM. The team was calm, professional, and incredibly caring. I can't recommend them enough.",
    rating: 5,
  },
  {
    name: "James Richardson",
    pet: "Luna — Persian Cat",
    text: "After trying several clinics in Dubai, we finally found our forever vet. Dr. Fatima treats Luna like her own. The clinic is spotless and the service is outstanding.",
    rating: 5,
  },
  {
    name: "Aisha Khan",
    pet: "Coco — French Bulldog",
    text: "The grooming services here are phenomenal. Coco always comes out looking like a million bucks. The dental check they recommended caught an issue early too!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
            Testimonials
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-forest mb-4">
            What Pet Parents Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-cream p-8 rounded-2xl"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <svg
                    key={j}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="#C9A96E"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-forest/70 leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <p className="font-heading font-bold text-forest">{t.name}</p>
                <p className="text-forest/50 text-sm">{t.pet}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
