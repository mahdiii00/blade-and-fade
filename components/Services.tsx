"use client";

import { motion } from "framer-motion";

const services = [
  {
    name: "Classic Haircut",
    price: "800 DA",
    desc: "Precision scissors & clipper work tailored to your style. Hot towel finish included.",
  },
  {
    name: "Beard Trim & Shape",
    price: "500 DA",
    desc: "Expert beard sculpting with straight razor edges. Steam towel prep.",
  },
  {
    name: "Hair + Beard Combo",
    price: "1,200 DA",
    desc: "The full experience. Haircut + beard grooming with premium product finish.",
  },
  {
    name: "Kids Cut",
    price: "600 DA",
    desc: "Patient, gentle cuts for ages 12 and under. Lollipop included.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-inter text-gold text-sm uppercase tracking-[0.3em] mb-3">
            Services
          </p>
          <h2 className="font-bebas text-5xl md:text-7xl uppercase text-white">
            Premium Cuts.
            <br />
            <span className="text-gold">Fair Prices.</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-white/[0.03] border border-white/10 p-8 transition-all duration-500 hover:border-gold/60 hover:bg-white/[0.06]"
            >
              <div className="absolute top-0 left-0 w-12 h-[2px] bg-gold/40 group-hover:w-full transition-all duration-500" />

              <h3 className="font-bebas text-2xl uppercase text-white mb-2">
                {service.name}
              </h3>
              <p className="font-bebas text-4xl text-gold mb-4">{service.price}</p>
              <p className="font-inter text-sm text-white/50 leading-relaxed">
                {service.desc}
              </p>

              <div className="mt-6 flex items-center gap-2 text-gold/60 text-xs uppercase tracking-[0.15em] font-inter">
                Book now <span className="text-sm">&rarr;</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
