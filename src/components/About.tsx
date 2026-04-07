"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?w=1200&q=80"
                alt="Cat receiving veterinary care"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-forest text-cream p-6 rounded-2xl shadow-xl hidden md:block">
              <p className="font-heading text-3xl font-bold text-gold">
                Since 2015
              </p>
              <p className="text-cream/70 text-sm mt-1">
                Serving Dubai&apos;s pets
              </p>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold font-medium text-sm tracking-widest uppercase mb-3">
              About Us
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-forest mb-6">
              A Decade of Caring for Dubai&apos;s Beloved Pets
            </h2>
            <p className="text-forest/70 text-lg leading-relaxed mb-6">
              Founded in 2015 by Dr. Fatima Al Rashid, Paws & Care was born from
              a simple belief: every pet deserves the same quality of healthcare
              as their owners. What started as a small clinic in Jumeirah has
              grown into one of Dubai&apos;s most trusted veterinary practices.
            </p>
            <p className="text-forest/70 text-lg leading-relaxed mb-8">
              Our team of experienced veterinarians combines cutting-edge
              medicine with genuine compassion. We treat every pet as if they
              were our own — because to us, they are family.
            </p>

            {/* Team member highlight */}
            <div className="flex items-center gap-4 p-4 bg-white rounded-xl">
              <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80"
                  alt="Dr. Fatima Al Rashid"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-heading font-bold text-forest">
                  Dr. Fatima Al Rashid
                </p>
                <p className="text-forest/60 text-sm">
                  Founder & Senior Veterinarian
                </p>
                <p className="text-forest/50 text-xs mt-0.5">
                  BVSc, MVSc — 15+ years experience
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
