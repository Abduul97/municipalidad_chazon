"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  MailCheck, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle,
  FileDown, Home, Shield,
} from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Spinner from "@/components/ui/Spinner";
import { adhesionSchema, type AdhesionInput } from "@/lib/validation";

const STEPS = ["Datos Personales", "Verificación", "Confirmación"];

export default function AdhesionPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [verificationCode, setVerificationCode] = useState(["", "", "", "", "", ""]);
  const [success, setSuccess] = useState(false);
  const [tramiteNumber, setTramiteNumber] = useState("");

  const {
    register,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<AdhesionInput>({
    resolver: zodResolver(adhesionSchema),
    mode: "onChange",
    defaultValues: { tipo_documento: "DNI" },
  });

  const handleNext = async () => {
    if (currentStep === 0) {
      const valid = await trigger();
      if (!valid) return;
      setCurrentStep(1);
    } else if (currentStep === 1) {
      const code = verificationCode.join("");
      if (code.length !== 6) return;
      setLoading(true);
      await new Promise((r) => setTimeout(r, 1500));
      setLoading(false);
      setCurrentStep(2);
    }
  };

  const handleConfirm = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    const num = `ADH-2026-${String(Math.floor(Math.random() * 99999)).padStart(6, "0")}`;
    setTramiteNumber(num);
    setLoading(false);
    setSuccess(true);
  };

  const handleCodeInput = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
    if (value && index < 5) {
      const next = document.getElementById(`code-${index + 1}`);
      next?.focus();
    }
  };

  const handleCodeKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !verificationCode[index] && index > 0) {
      const prev = document.getElementById(`code-${index - 1}`);
      prev?.focus();
    }
  };

  const data = getValues();

  if (success) {
    return (
      <div className="section-container pb-16">
        <Breadcrumb items={[{ label: "Servicios", href: "/#servicios" }, { label: "Adhesión Electrónica" }]} />
        <div className="max-w-lg mx-auto text-center card p-8 md:p-10 animate-slide-up">
          <div className="w-16 h-16 rounded-full bg-success-50 text-success-500 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={36} />
          </div>
          <h2 className="font-heading font-bold text-2xl text-neutral-900 dark:text-white mb-2">
            ¡Adhesión Completada!
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            Tu número de trámite:
          </p>
          <div className="py-3 px-6 rounded-xl bg-primary-50 dark:bg-primary-900/20 inline-block mb-6">
            <p className="font-mono font-bold text-xl text-primary-500">{tramiteNumber}</p>
          </div>
          <p className="text-sm text-neutral-500 mb-8">
            Pronto recibirás notificaciones en tu email y WhatsApp.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button className="btn-primary">
              <FileDown size={16} /> Descargar Comprobante
            </button>
            <a href="/" className="btn-ghost">
              <Home size={16} /> Inicio
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section-container pb-16">
      <Breadcrumb items={[{ label: "Servicios", href: "/#servicios" }, { label: "Adhesión Electrónica" }]} />

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-accent-50 text-accent-500 flex items-center justify-center mx-auto mb-4">
            <MailCheck size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl text-neutral-900 dark:text-white mb-2">
            Adhesión a Dirección Electrónica
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Recibí notificaciones digitales de la municipalidad.
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {STEPS.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-heading font-semibold transition-all ${
                i === currentStep
                  ? "bg-primary-500 text-white"
                  : i < currentStep
                  ? "bg-success-50 text-success-600"
                  : "bg-neutral-100 text-neutral-400 dark:bg-neutral-800"
              }`}>
                {i < currentStep ? <CheckCircle2 size={14} /> : <span>{i + 1}</span>}
                <span className="hidden sm:inline">{step}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`w-8 h-0.5 ${i < currentStep ? "bg-success-500" : "bg-neutral-200 dark:bg-neutral-700"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="card p-6 md:p-8">
          {/* Step 1: Datos Personales */}
          {currentStep === 0 && (
            <div className="space-y-5 animate-fade-in">
              <h3 className="font-heading font-bold text-lg text-neutral-900 dark:text-white mb-4">
                Paso 1 de 3: Datos Personales
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-field">Tipo de Documento</label>
                  <select className="input-field" {...register("tipo_documento")}>
                    <option value="DNI">DNI</option>
                    <option value="CUIT">CUIT</option>
                    <option value="CUIL">CUIL</option>
                  </select>
                </div>
                <div>
                  <label className="label-field">Número de Documento</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Ej: 35123456"
                    className="input-field"
                    {...register("documento")}
                  />
                  {errors.documento && (
                    <p className="mt-1 text-sm text-error-500 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.documento.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="label-field">Nombre Completo</label>
                <input
                  type="text"
                  placeholder="Juan García Pérez"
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
                <label className="label-field">Email</label>
                <input
                  type="email"
                  placeholder="juan@ejemplo.com"
                  className="input-field"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-error-500 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="label-field">Teléfono (WhatsApp)</label>
                <div className="flex gap-2">
                  <span className="input-field w-16 text-center text-neutral-500 flex items-center justify-center">
                    +54
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="3534790085"
                    className="input-field flex-1"
                    {...register("telefono")}
                  />
                </div>
                {errors.telefono && (
                  <p className="mt-1 text-sm text-error-500 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.telefono.message}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Verificación */}
          {currentStep === 1 && (
            <div className="text-center animate-fade-in">
              <h3 className="font-heading font-bold text-lg text-neutral-900 dark:text-white mb-2">
                Paso 2 de 3: Verificación
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                Hemos enviado un código a:
              </p>
              <p className="font-mono font-semibold text-primary-500 mb-8">
                +54 {data.telefono || "---"}
              </p>

              <div className="flex items-center justify-center gap-2 mb-6">
                {verificationCode.map((digit, i) => (
                  <input
                    key={i}
                    id={`code-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleCodeInput(i, e.target.value)}
                    onKeyDown={(e) => handleCodeKeyDown(i, e)}
                    className="w-12 h-14 text-center text-xl font-mono font-bold input-field"
                  />
                ))}
              </div>

              <p className="text-xs text-neutral-500 mb-2">
                <Shield size={12} className="inline mr-1" />
                Para la demo, ingresá cualquier código de 6 dígitos
              </p>
            </div>
          )}

          {/* Step 3: Confirmación */}
          {currentStep === 2 && (
            <div className="animate-fade-in">
              <h3 className="font-heading font-bold text-lg text-neutral-900 dark:text-white mb-6">
                Paso 3 de 3: Confirmación
              </h3>
              <div className="rounded-xl bg-neutral-50 dark:bg-neutral-800 p-5 space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Nombre</span>
                  <span className="font-semibold text-neutral-800 dark:text-neutral-200">{data.nombre || "---"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Documento</span>
                  <span className="font-mono text-neutral-800 dark:text-neutral-200">{data.tipo_documento} {data.documento}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Email</span>
                  <span className="text-neutral-800 dark:text-neutral-200">{data.email || "---"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500">Teléfono</span>
                  <span className="font-mono text-neutral-800 dark:text-neutral-200">+54 {data.telefono || "---"}</span>
                </div>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 text-center">
                ¿Todo correcto? Confirmá tu adhesión.
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-neutral-100 dark:border-neutral-700">
            {currentStep > 0 ? (
              <button
                onClick={() => setCurrentStep((s) => s - 1)}
                className="btn-ghost"
                disabled={loading}
              >
                <ArrowLeft size={16} /> Anterior
              </button>
            ) : (
              <div />
            )}

            {currentStep < 2 ? (
              <button onClick={handleNext} className="btn-primary" disabled={loading}>
                {loading ? <Spinner size="sm" /> : null}
                Siguiente <ArrowRight size={16} />
              </button>
            ) : (
              <button onClick={handleConfirm} className="btn-accent" disabled={loading}>
                {loading ? <Spinner size="sm" /> : <CheckCircle2 size={16} />}
                {loading ? "Procesando..." : "CONFIRMAR ADHESIÓN"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
