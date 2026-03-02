"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NOTICIAS_MOCK } from "@/lib/constants";
import NewsCard from "@/components/ui/NewsCard";
import { motion } from "framer-motion";

export default function NewsSection() {
  const noticias = NOTICIAS_MOCK.slice(0, 4);

  return (
    <section className="section-spacing bg-white dark:bg-neutral-800/50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-accent-50 dark:bg-accent-900/30 text-accent-600 dark:text-accent-300 text-xs font-heading font-semibold uppercase tracking-wider mb-3">
              Noticias
            </span>
            <h2 className="text-neutral-900 dark:text-white">
              Últimas novedades
            </h2>
          </div>
          <Link
            href="/noticias"
            className="hidden sm:flex items-center gap-1.5 font-heading font-semibold text-sm text-primary-500 hover:text-primary-600 transition-colors"
          >
            Ver todas <ArrowRight size={16} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {noticias.map((noticia, i) => (
            <motion.div
              key={noticia.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={i === 0 ? "lg:col-span-2" : ""}
            >
              <NewsCard noticia={noticia} featured={i === 0} />
            </motion.div>
          ))}
        </div>

        <Link
          href="/noticias"
          className="sm:hidden flex items-center justify-center gap-1.5 mt-8 font-heading font-semibold text-sm text-primary-500"
        >
          Ver todas las noticias <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
