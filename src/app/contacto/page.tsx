"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Send, CheckCircle2, AlertCircle, MapPin, Phone,
  Mail, Clock, MessageCircle, RotateCcw,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Spinner from "@/components/ui/Spinner";
import { contactoSchema, type ContactoInput } from "@/lib/validation";
import { CONTACT } from "@/lib/constants";

export default function ContactoPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<ContactoInput>({
    resolver: zodResolver(contactoSchema),
    mode: "onChange",
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onSubmit = async (_data: ContactoInput) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setSuccess(true);
  };

  const handleReset = () => {
    reset();
    setSuccess(false);
  };

  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        <div className="section-container pb-16">
          <Breadcrumb items={[{ label: "Contacto" }]} />

          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="w-14 h-14 rounded-2xl bg-accent-50 text-accent-500 flex items-center justify-center mx-auto mb-4">
                <MessageCircle size={28} />
              </div>
              <h1 className="text-3xl md:text-4xl text-neutral-900 dark:text-white mb-2">
                Contacto
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400">
                Envianos tu consulta, reclamo o sugerencia.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Form */}
              <div className="lg:col-span-2">
                {success ? (
                  <div className="card p-8 text-center animate-slide-up">
                    <div className="w-16 h-16 rounded-full bg-success-50 text-success-500 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={36} />
                    </div>
                    <h2 className="font-heading font-bold text-2xl text-neutral-900 dark:text-white mb-2">
                      ¡Mensaje enviado!
                    </h2>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                      Recibimos tu mensaje. Te responderemos a la brevedad por email.
                    </p>
                    <button onClick={handleReset} className="btn-primary">
                      <RotateCcw size={16} /> Enviar otro mensaje
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="card p-6 md:p-8">
                    <div className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="nombre" className="label-field">
                            Nombre completo
                          </label>
                          <input
                            id="nombre"
                            type="text"
                            placeholder="Tu nombre"
                            className="input-field"
                            {...register("nombre")}
                          />
                          {errors.nombre && (
                            <p className="mt-1 text-sm text-error-500 flex items-center gap-1">
                              <AlertCircle size={12} /> {errors.nombre.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="email" className="label-field">
                            Email
                          </label>
                          <input
                            id="email"
                            type="email"
                            placeholder="tu@email.com"
                            className="input-field"
                            {...register("email")}
                          />
                          {errors.email && (
                            <p className="mt-1 text-sm text-error-500 flex items-center gap-1">
                              <AlertCircle size={12} /> {errors.email.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="asunto" className="label-field">
                          Asunto
                        </label>
                        <input
                          id="asunto"
                          type="text"
                          placeholder="¿Sobre qué es tu consulta?"
                          className="input-field"
                          {...register("asunto")}
                        />
                        {errors.asunto && (
                          <p className="mt-1 text-sm text-error-500 flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.asunto.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="mensaje" className="label-field">
                          Mensaje
                        </label>
                        <textarea
                          id="mensaje"
                          rows={5}
                          placeholder="Describí tu consulta, reclamo o sugerencia..."
                          className="input-field resize-none"
                          {...register("mensaje")}
                        />
                        {errors.mensaje && (
                          <p className="mt-1 text-sm text-error-500 flex items-center gap-1">
                            <AlertCircle size={12} /> {errors.mensaje.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!isValid || loading}
                      className="btn-primary w-full mt-6"
                    >
                      {loading ? <Spinner size="sm" /> : <Send size={18} />}
                      {loading ? "Enviando..." : "Enviar mensaje"}
                    </button>
                  </form>
                )}
              </div>

              {/* Sidebar info */}
              <div className="space-y-4">
                <div className="card p-5">
                  <h3 className="font-heading font-bold text-base text-neutral-900 dark:text-white mb-4">
                    Información de contacto
                  </h3>
                  <ul className="space-y-4">
                    <li>
                      <a
                        href={`tel:${CONTACT.phone}`}
                        className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-500 transition-colors"
                      >
                        <Phone size={16} className="text-primary-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                            {CONTACT.phoneDisplay}
                          </p>
                          <p className="text-xs">Línea directa</p>
                        </div>
                      </a>
                    </li>
                    <li>
                      <a
                        href={CONTACT.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-green-500 transition-colors"
                      >
                        <MessageCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                            WhatsApp
                          </p>
                          <p className="text-xs">Respuesta rápida</p>
                        </div>
                      </a>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                      <Mail size={16} className="text-primary-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                          {CONTACT.email}
                        </p>
                        <p className="text-xs">Consultas generales</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="card p-5">
                  <h3 className="font-heading font-bold text-base text-neutral-900 dark:text-white mb-4">
                    Horarios y ubicación
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                      <Clock size={16} className="text-accent-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                          Atención al público
                        </p>
                        <p className="text-xs">{CONTACT.horarios}</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                      <MapPin size={16} className="text-accent-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-neutral-800 dark:text-neutral-200">
                          Dirección
                        </p>
                        <p className="text-xs">{CONTACT.address}</p>
                      </div>
                    </li>
                  </ul>
                  <a
                    href={CONTACT.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 block w-full h-28 rounded-lg bg-gradient-to-br from-primary-100 to-primary-50 dark:from-neutral-700 dark:to-neutral-600 flex items-center justify-center hover:opacity-80 transition-opacity"
                  >
                    <div className="flex flex-col items-center gap-1 text-primary-400">
                      <MapPin size={20} />
                      <span className="text-xs font-heading font-semibold">
                        Ver en Google Maps
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
