"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, #C9A84C 0%, transparent 50%), radial-gradient(circle at 80% 50%, #C9A84C 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="font-inter text-gold text-sm uppercase tracking-[0.3em] mb-6">
            Since 2024
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-bebas text-8xl md:text-[10rem] leading-[0.85] text-white uppercase"
        >
          <span className="block">Sharp Cuts.</span>
          <span className="block text-gold">Cleaner Style.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="font-inter text-white/60 text-lg md:text-xl mt-6 tracking-wide max-w-xl mx-auto"
        >
          Premium grooming for the modern man.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10"
        >
          <motion.a
            href="#booking"
            className="inline-flex items-center gap-3 font-inter text-sm uppercase tracking-[0.2em] bg-gold text-dark px-10 py-4 transition-all hover:bg-gold/90"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(201, 168, 76, 0.3)" }}
            whileTap={{ scale: 0.98 }}
          >
            Book Your Cut
            <span className="text-lg">&rarr;</span>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-1.5"
          >
            <div className="w-1 h-2 bg-gold rounded-full" />
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-8 w-px h-32 bg-gold/20" />
        <div className="absolute bottom-1/4 right-12 w-px h-24 bg-gold/20" />
        <div className="absolute top-1/3 right-1/4 w-16 h-16 border border-gold/10 rotate-45" />
        <div className="absolute bottom-1/3 left-1/4 w-8 h-8 border border-gold/10 rotate-45" />
      </div>
    </section>
  );
}
