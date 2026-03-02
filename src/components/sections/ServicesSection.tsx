"use client";

import { SERVICIOS } from "@/lib/constants";
import ServiceCard from "@/components/ui/ServiceCard";
import { motion } from "framer-motion";

export default function ServicesSection() {
  return (
    <section id="servicios" className="section-spacing bg-neutral-50 dark:bg-neutral-900">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-300 text-xs font-heading font-semibold uppercase tracking-wider mb-3">
            Servicios
          </span>
          <h2 className="text-neutral-900 dark:text-white mb-3">
            ¿Qué necesitás hacer?
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-lg mx-auto">
            Accedé a todos los trámites y servicios de la municipalidad de forma rápida y digital.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICIOS.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <ServiceCard service={service} index={i} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
