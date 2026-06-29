"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Best fade I've ever had. The attention to detail is unreal — walked out feeling like a new man.",
    author: "Karim M.",
  },
  {
    quote:
      "The hot towel shave is an experience. Been coming here for 6 months and never been disappointed.",
    author: "Yassine K.",
  },
  {
    quote:
      "Finally found a barber who understands texture. My beard has never looked this clean.",
    author: "Amine S.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-inter text-gold text-sm uppercase tracking-[0.3em] mb-3">
            Testimonials
          </p>
          <h2 className="font-bebas text-5xl md:text-7xl uppercase text-white">
            What Our
            <br />
            <span className="text-gold">Clients Say</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative border border-white/10 p-8 hover:border-gold/30 transition-colors duration-500"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, s) => (
                  <span key={s} className="text-gold text-lg">
                    &#9733;
                  </span>
                ))}
              </div>
              <p className="font-inter text-white/70 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="font-bebas text-lg uppercase text-gold tracking-wider">
                &mdash; {t.author}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
