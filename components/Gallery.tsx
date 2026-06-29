"use client";

import { motion } from "framer-motion";

const items = [
  "from-zinc-900 via-zinc-800 to-zinc-900",
  "from-neutral-900 via-stone-800 to-zinc-900",
  "from-zinc-800 via-zinc-900 to-stone-900",
  "from-stone-900 via-neutral-900 to-zinc-800",
  "from-zinc-900 via-stone-800 to-neutral-900",
  "from-neutral-800 via-zinc-900 to-stone-900",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-inter text-gold text-sm uppercase tracking-[0.3em] mb-3">
            Gallery
          </p>
          <h2 className="font-bebas text-5xl md:text-7xl uppercase text-white">
            Our Work.
            <br />
            <span className="text-gold">Our Craft.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((gradient, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className={`relative aspect-square bg-gradient-to-br ${gradient} overflow-hidden group cursor-pointer border border-white/5 hover:border-gold/30 transition-colors duration-500`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 border border-white/10 rotate-45 group-hover:border-gold/30 transition-colors duration-500" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="font-inter text-xs uppercase tracking-[0.15em] text-gold">
                  View work &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
