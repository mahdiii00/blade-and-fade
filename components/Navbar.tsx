"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["Services", "Gallery", "About", "Book Now"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-dark/95 backdrop-blur-md border-b border-gold/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.a
          href="#"
          className="flex items-center gap-2 text-xl tracking-[0.15em] uppercase text-white"
          whileHover={{ scale: 1.02 }}
        >
          <span className="text-gold text-2xl">&#9986;</span>
          <span className="font-bebas text-2xl tracking-wider">Blade &amp; Fade</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) =>
            link === "Book Now" ? (
              <motion.a
                key={link}
                href="#booking"
                className="font-inter text-sm uppercase tracking-[0.15em] text-dark bg-gold px-6 py-2.5 transition-colors hover:bg-gold/90"
                whileHover={{ scale: 1.05 }}
              >
                {link}
              </motion.a>
            ) : (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "")}`}
                className="font-inter text-sm uppercase tracking-[0.15em] text-white/70 transition-colors hover:text-gold"
              >
                {link}
              </a>
            )
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-[2px] bg-white"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-[2px] bg-white"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-[2px] bg-white"
          />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-dark/95 backdrop-blur-md border-b border-gold/20 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((link) =>
                link === "Book Now" ? (
                  <a
                    key={link}
                    href="#booking"
                    onClick={() => setMobileOpen(false)}
                    className="font-inter text-sm uppercase tracking-[0.15em] text-dark bg-gold px-6 py-2.5 text-center"
                  >
                    {link}
                  </a>
                ) : (
                  <a
                    key={link}
                    href={`#${link.toLowerCase().replace(" ", "")}`}
                    onClick={() => setMobileOpen(false)}
                    className="font-inter text-sm uppercase tracking-[0.15em] text-white/70 hover:text-gold text-center"
                  >
                    {link}
                  </a>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
