import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import type { Noticia } from "@/types";
import { formatDate } from "@/lib/utils";

interface NewsCardProps {
  noticia: Noticia;
  featured?: boolean;
}

export default function NewsCard({ noticia, featured = false }: NewsCardProps) {
  const categoryColors: Record<string, string> = {
    Institucional: "bg-primary-100 text-primary-700",
    Salud: "bg-green-100 text-green-700",
    Obras: "bg-amber-100 text-amber-700",
    Cultura: "bg-purple-100 text-purple-700",
  };

  const badgeClass = categoryColors[noticia.categoria] ?? "bg-neutral-100 text-neutral-700";

  return (
    <article className={`card group overflow-hidden ${featured ? "md:col-span-2 md:flex" : ""}`}>
      {/* Image placeholder */}
      <div
        className={`relative bg-gradient-to-br from-primary-100 to-primary-50 dark:from-neutral-700 dark:to-neutral-800 ${
          featured ? "md:w-2/5 h-48 md:h-auto" : "h-44"
        }`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-primary-200/50 dark:bg-neutral-600 flex items-center justify-center">
            <span className="text-3xl">📰</span>
          </div>
        </div>
        <div className="absolute top-3 left-3">
          <span className={`px-2.5 py-1 rounded-md text-xs font-heading font-semibold ${badgeClass}`}>
            {noticia.categoria}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className={`p-5 flex flex-col ${featured ? "md:w-3/5 md:p-6" : ""}`}>
        <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
          <Calendar size={12} />
          <time dateTime={noticia.fecha}>{formatDate(noticia.fecha)}</time>
        </div>

        <h3 className={`font-heading font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors ${
          featured ? "text-xl" : "text-base"
        }`}>
          {noticia.titulo}
        </h3>

        <p className="text-sm text-neutral-600 dark:text-neutral-400 flex-1 mb-4 line-clamp-2">
          {noticia.resumen}
        </p>

        <Link
          href={`/noticias#${noticia.id}`}
          className="flex items-center gap-1.5 text-sm font-heading font-semibold text-primary-500 hover:text-primary-600 transition-colors group-hover:gap-2.5"
        >
          Leer más <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
