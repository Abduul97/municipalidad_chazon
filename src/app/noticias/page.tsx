"use client";

import { useState, useMemo } from "react";
import { Newspaper } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumb from "@/components/ui/Breadcrumb";
import NewsCard from "@/components/ui/NewsCard";
import { NOTICIAS_MOCK } from "@/lib/constants";

const CATEGORIES = ["Todas", "Institucional", "Salud", "Obras", "Cultura"];

export default function NoticiasPage() {
  const [activeCategory, setActiveCategory] = useState("Todas");

  const filtered = useMemo(() => {
    if (activeCategory === "Todas") return NOTICIAS_MOCK;
    return NOTICIAS_MOCK.filter((n) => n.categoria === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        <div className="section-container pb-16">
          <Breadcrumb items={[{ label: "Noticias" }]} />

          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-accent-50 text-accent-500 flex items-center justify-center mx-auto mb-4">
                <Newspaper size={28} />
              </div>
              <h1 className="text-3xl md:text-4xl text-neutral-900 dark:text-white mb-2">
                Noticias
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400">
                Todas las novedades de la Municipalidad de Chazón.
              </p>
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-heading font-semibold transition-all ${
                    activeCategory === cat
                      ? "bg-primary-500 text-white"
                      : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* News grid */}
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filtered.map((noticia, i) => (
                  <div
                    key={noticia.id}
                    className={i === 0 && filtered.length > 2 ? "md:col-span-2" : ""}
                  >
                    <NewsCard noticia={noticia} featured={i === 0 && filtered.length > 2} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="card p-8 text-center">
                <Newspaper size={48} className="text-neutral-300 mx-auto mb-4" />
                <p className="text-neutral-600 dark:text-neutral-400">
                  No hay noticias en esta categoría.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
