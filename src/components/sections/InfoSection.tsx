"use client";

import { MapPin, Phone, Mail, Clock, MessageCircle, Users } from "lucide-react";
import { CONTACT, AUTORIDADES } from "@/lib/constants";
import { motion } from "framer-motion";

export default function InfoSection() {
  return (
    <section className="section-spacing bg-neutral-50 dark:bg-neutral-900">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-300 text-xs font-heading font-semibold uppercase tracking-wider mb-3">
            Información
          </span>
          <h2 className="text-neutral-900 dark:text-white">
            Encontrá lo que necesitás
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="card p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center">
                <Phone size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg text-neutral-900 dark:text-white">
                Contacto
              </h3>
            </div>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-500 transition-colors">
                  <Phone size={16} className="text-primary-400 shrink-0" />
                  <div>
                    <p className="font-semibold text-neutral-800 dark:text-neutral-200">{CONTACT.phoneDisplay}</p>
                    <p className="text-xs">Línea directa</p>
                  </div>
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-green-500 transition-colors">
                  <MessageCircle size={16} className="text-green-500 shrink-0" />
                  <div>
                    <p className="font-semibold text-neutral-800 dark:text-neutral-200">WhatsApp</p>
                    <p className="text-xs">Respondemos en horario laboral</p>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-500 transition-colors">
                  <Mail size={16} className="text-primary-400 shrink-0" />
                  <div>
                    <p className="font-semibold text-neutral-800 dark:text-neutral-200">{CONTACT.email}</p>
                    <p className="text-xs">Consultas generales</p>
                  </div>
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Hours + Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="card p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-accent-50 text-accent-500 flex items-center justify-center">
                <Clock size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg text-neutral-900 dark:text-white">
                Horarios y Ubicación
              </h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm">
                <Clock size={16} className="text-accent-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-neutral-800 dark:text-neutral-200">Atención al público</p>
                  <p className="text-neutral-600 dark:text-neutral-400">{CONTACT.horarios}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-accent-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-neutral-800 dark:text-neutral-200">Dirección</p>
                  <p className="text-neutral-600 dark:text-neutral-400">{CONTACT.address}</p>
                </div>
              </div>
              {/* Map placeholder */}
              <a
                href={CONTACT.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full h-32 rounded-lg bg-gradient-to-br from-primary-100 to-primary-50 dark:from-neutral-700 dark:to-neutral-600 flex items-center justify-center hover:opacity-80 transition-opacity overflow-hidden"
              >
                <div className="flex flex-col items-center gap-1 text-primary-400">
                  <MapPin size={24} />
                  <span className="text-xs font-heading font-semibold">Ver en Google Maps</span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Autoridades */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="card p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-500 flex items-center justify-center">
                <Users size={20} />
              </div>
              <h3 className="font-heading font-bold text-lg text-neutral-900 dark:text-white">
                Autoridades
              </h3>
            </div>
            <ul className="space-y-4">
              {AUTORIDADES.map((auth) => (
                <li key={auth.cargo} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-200 to-primary-100 dark:from-neutral-600 dark:to-neutral-700 flex items-center justify-center">
                    <span className="text-sm font-heading font-bold text-primary-600 dark:text-primary-300">
                      {auth.nombre.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-sm text-neutral-800 dark:text-neutral-200">
                      {auth.nombre}
                    </p>
                    <p className="text-xs text-neutral-500">{auth.cargo}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
