"use client";

import { motion } from "framer-motion";

const services = [
  "Classic Haircut - 800 DA",
  "Beard Trim & Shape - 500 DA",
  "Hair + Beard Combo - 1,200 DA",
  "Kids Cut - 600 DA",
];

export default function Booking() {
  return (
    <section id="booking" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-inter text-gold text-sm uppercase tracking-[0.3em] mb-3">
            Booking
          </p>
          <h2 className="font-bebas text-5xl md:text-7xl uppercase text-white leading-[1.1]">
            Ready for a
            <br />
            <span className="text-gold">Fresh Look?</span>
          </h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={(e) => e.preventDefault()}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <label className="block font-inter text-xs uppercase tracking-[0.2em] text-white/40 mb-2">
                Your Name
              </label>
              <input
                type="text"
                placeholder="e.g. Karim"
                className="w-full bg-white/[0.03] border border-white/10 px-5 py-4 text-white placeholder:text-white/20 font-inter text-sm focus:outline-none focus:border-gold/60 transition-colors"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
            >
              <label className="block font-inter text-xs uppercase tracking-[0.2em] text-white/40 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+213 5XX XX XX XX"
                className="w-full bg-white/[0.03] border border-white/10 px-5 py-4 text-white placeholder:text-white/20 font-inter text-sm focus:outline-none focus:border-gold/60 transition-colors"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <label className="block font-inter text-xs uppercase tracking-[0.2em] text-white/40 mb-2">
              Service
            </label>
            <select className="w-full bg-white/[0.03] border border-white/10 px-5 py-4 text-white font-inter text-sm focus:outline-none focus:border-gold/60 transition-colors appearance-none">
              <option value="" disabled selected className="bg-dark">
                Select a service
              </option>
              {services.map((s) => (
                <option key={s} value={s} className="bg-dark">
                  {s}
                </option>
              ))}
            </select>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45 }}
          >
            <label className="block font-inter text-xs uppercase tracking-[0.2em] text-white/40 mb-2">
              Preferred Date
            </label>
            <input
              type="date"
              className="w-full bg-white/[0.03] border border-white/10 px-5 py-4 text-white font-inter text-sm focus:outline-none focus:border-gold/60 transition-colors"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="pt-4"
          >
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(201, 168, 76, 0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full font-inter text-sm uppercase tracking-[0.2em] bg-gold text-dark px-10 py-5 transition-colors hover:bg-gold/90"
            >
              Book Now
            </motion.button>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
}
