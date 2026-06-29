"use client";

import { motion } from "framer-motion";

const items = [
  {
    icon: "\u26A1",
    title: "Fast & Precise",
    desc: "We respect your time. Every cut is executed with surgical precision in under 30 minutes.",
  },
  {
    icon: "\uD83D\uDC88",
    title: "Expert Barbers",
    desc: "Years of experience behind every chair. Trained in classic and modern techniques.",
  },
  {
    icon: "\u2728",
    title: "Premium Products",
    desc: "Only the finest pomades, oils, and treatments for your hair and beard.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 px-6 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-inter text-gold text-sm uppercase tracking-[0.3em] mb-3">
            Why Choose Us
          </p>
          <h2 className="font-bebas text-5xl md:text-7xl uppercase text-white">
            The Blade &amp; Fade
            <br />
            <span className="text-gold">Difference</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative text-center px-8 py-12"
            >
              {i > 0 && (
                <div className="hidden md:block absolute left-0 top-1/4 bottom-1/4 w-px bg-white/10" />
              )}
              <span className="text-5xl block mb-6">{item.icon}</span>
              <h3 className="font-bebas text-2xl uppercase text-white mb-3">
                {item.title}
              </h3>
              <p className="font-inter text-sm text-white/50 leading-relaxed max-w-xs mx-auto">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
