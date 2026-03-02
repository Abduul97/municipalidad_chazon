"use client";

import Link from "next/link";
import {
  Receipt, MailCheck, BarChart3, BookOpen, Scale, MessageCircle,
  ExternalLink, ArrowRight,
} from "lucide-react";
import type { ServicioCard } from "@/types";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  receipt: <Receipt size={28} />,
  "mail-check": <MailCheck size={28} />,
  "bar-chart-3": <BarChart3 size={28} />,
  "book-open": <BookOpen size={28} />,
  scale: <Scale size={28} />,
  "message-circle": <MessageCircle size={28} />,
};

interface ServiceCardProps {
  service: ServicioCard;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const isAccent = service.color === "accent";
  const icon = iconMap[service.icon] ?? <Receipt size={28} />;

  const content = (
    <div
      className={cn(
        "card group relative p-6 flex flex-col h-full overflow-hidden cursor-pointer",
        "border border-transparent hover:border-primary-100 dark:hover:border-neutral-600"
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Decorative corner */}
      <div
        className={cn(
          "absolute top-0 right-0 w-20 h-20 rounded-bl-[40px] opacity-[0.07] transition-opacity group-hover:opacity-[0.12]",
          isAccent ? "bg-accent-500" : "bg-primary-500"
        )}
      />

      <div
        className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300",
          "group-hover:scale-110",
          isAccent
            ? "bg-accent-50 text-accent-600 group-hover:bg-accent-100"
            : "bg-primary-50 text-primary-600 group-hover:bg-primary-100"
        )}
      >
        {icon}
      </div>

      <h3 className="font-heading font-bold text-lg text-neutral-900 dark:text-white mb-2">
        {service.title}
      </h3>

      <p className="text-neutral-600 dark:text-neutral-400 text-sm flex-1 mb-4">
        {service.description}
      </p>

      <div
        className={cn(
          "flex items-center gap-1.5 font-heading font-semibold text-sm transition-all duration-200",
          "group-hover:gap-2.5",
          isAccent ? "text-accent-500" : "text-primary-500"
        )}
      >
        {service.isExternal ? (
          <>
            Explorar <ExternalLink size={14} />
          </>
        ) : (
          <>
            Acceder <ArrowRight size={14} />
          </>
        )}
      </div>
    </div>
  );

  if (service.isExternal) {
    return (
      <a href={service.href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <Link href={service.href}>{content}</Link>;
}
