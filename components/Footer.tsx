"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-1"
          >
            <a href="#" className="flex items-center gap-2 text-xl mb-4">
              <span className="text-gold text-2xl">&#9986;</span>
              <span className="font-bebas text-2xl tracking-wider text-white">
                Blade &amp; Fade
              </span>
            </a>
            <p className="font-inter text-sm text-white/40 leading-relaxed max-w-xs">
              Premium grooming for the modern man. Walk in, level up.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-bebas text-lg uppercase text-gold mb-4">Contact</h4>
            <ul className="space-y-2 font-inter text-sm text-white/50">
              <li>123 Rue Didouche Mourad</li>
              <li>Alger, Algeria</li>
              <li>
                <a href="tel:+213555123456" className="hover:text-gold transition-colors">
                  +213 555 12 34 56
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@bladeandfade.dz"
                  className="hover:text-gold transition-colors"
                >
                  hello@bladeandfade.dz
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-bebas text-lg uppercase text-gold mb-4">Hours</h4>
            <ul className="space-y-2 font-inter text-sm text-white/50">
              <li className="flex justify-between gap-8">
                <span>Mon - Fri</span>
                <span className="text-white/70">9AM - 8PM</span>
              </li>
              <li className="flex justify-between gap-8">
                <span>Saturday</span>
                <span className="text-white/70">10AM - 6PM</span>
              </li>
              <li className="flex justify-between gap-8">
                <span>Sunday</span>
                <span className="text-gold">Closed</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-bebas text-lg uppercase text-gold mb-4">Follow</h4>
            <div className="flex gap-4">
              {["IG", "FB", "TT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-10 h-10 border border-white/10 flex items-center justify-center font-inter text-xs uppercase tracking-wider text-white/50 hover:border-gold/60 hover:text-gold transition-all duration-300"
                >
                  {s}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-inter text-xs text-white/30">
            &copy; {new Date().getFullYear()} Blade &amp; Fade. All rights reserved.
          </p>
          <p className="font-inter text-xs text-white/20">
            Sharp cuts. Cleaner style.
          </p>
        </div>
      </div>
    </footer>
  );
}
