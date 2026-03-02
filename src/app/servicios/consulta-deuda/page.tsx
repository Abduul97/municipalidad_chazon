"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search, FileDown, Phone, RotateCcw, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Spinner from "@/components/ui/Spinner";
import { consultaDeudaSchema, type ConsultaDeudaInput } from "@/lib/validation";
import { formatCurrency, formatShortDate } from "@/lib/utils";
import type { DeudaResponse } from "@/types";


const TIPOS_CUENTA = [
  { value: "", label: "Seleccionar tipo de cuenta" },
  { value: "automotor", label: "Impuesto automotor" },
  { value: "agua", label: "Servicio de agua" },
  { value: "propiedad", label: "Tasa a la propiedad" },
  { value: "otros", label: "Otros" },
];

// Mock data
const MOCK_RESPONSES: Record<string, DeudaResponse | null> = {
  "35123456": {
    deuda_total: 15234.5,
    titular: "Juan García Pérez",
    detalles: [
      { concepto: "Impuesto Automotor 2024", vencimiento: "2024-03-15", monto: 8500 },
      { concepto: "Impuesto Automotor 2025", vencimiento: "2025-05-15", monto: 6734.5 },
    ],
  },
  "28654321": {
    deuda_total: 0,
    detalles: [],
  },
};

type ResultState = "idle" | "loading" | "success" | "no-debt" | "error";

export default function ConsultaDeudaPage() {
  const [resultState, setResultState] = useState<ResultState>("idle");
  const [deuda, setDeuda] = useState<DeudaResponse | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<ConsultaDeudaInput>({
    resolver: zodResolver(consultaDeudaSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: ConsultaDeudaInput) => {
    setResultState("loading");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 2000));

    const result = MOCK_RESPONSES[data.documento];
    if (result) {
      setDeuda(result);
      setResultState(result.deuda_total > 0 ? "success" : "no-debt");
    } else {
      setResultState("error");
    }
  };

  const handleReset = () => {
    reset();
    setResultState("idle");
    setDeuda(null);
  };

  return (
    <div className="section-container pb-16">
      <Breadcrumb items={[{ label: "Servicios", href: "/#servicios" }, { label: "Consulta de Deuda" }]} />

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center mx-auto mb-4">
            <Search size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl text-neutral-900 dark:text-white mb-2">
            Consulta de Deuda
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Verificá tu deuda en la municipalidad ingresando tus datos.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="card p-6 md:p-8 mb-6">
          <div className="space-y-5">
            {/* Documento */}
            <div>
              <label htmlFor="documento" className="label-field">
                Documento (DNI/CUIT)
              </label>
              <input
                id="documento"
                type="text"
                inputMode="numeric"
                placeholder="Ej: 35123456"
                className="input-field"
                {...register("documento")}
              />
              {errors.documento && (
                <p className="mt-1.5 text-sm text-error-500 flex items-center gap-1">
                  <AlertCircle size={14} /> {errors.documento.message}
                </p>
              )}
              <p className="mt-1 text-xs text-neutral-500">
                Probá con 35123456 (con deuda) o 28654321 (sin deuda) para demo
              </p>
            </div>

            {/* Tipo Cuenta */}
            <div>
              <label htmlFor="tipo_cuenta" className="label-field">
                Tipo de Cuenta
              </label>
              <select
                id="tipo_cuenta"
                className="input-field appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%236C757D%22%20d%3D%22M6%208L1%203h10z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center]"
                {...register("tipo_cuenta")}
              >
                {TIPOS_CUENTA.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.tipo_cuenta && (
                <p className="mt-1.5 text-sm text-error-500 flex items-center gap-1">
                  <AlertCircle size={14} /> {errors.tipo_cuenta.message}
                </p>
              )}
            </div>

            {/* Número Cuenta */}
            <div>
              <label htmlFor="numero_cuenta" className="label-field">
                Número de Cuenta
              </label>
              <input
                id="numero_cuenta"
                type="text"
                inputMode="numeric"
                placeholder="Ingresá tu número de cuenta"
                className="input-field"
                {...register("numero_cuenta")}
              />
              {errors.numero_cuenta && (
                <p className="mt-1.5 text-sm text-error-500 flex items-center gap-1">
                  <AlertCircle size={14} /> {errors.numero_cuenta.message}
                </p>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 mt-8">
            <button
              type="submit"
              disabled={!isValid || resultState === "loading"}
              className="btn-primary flex-1"
            >
              {resultState === "loading" ? (
                <Spinner size="sm" />
              ) : (
                <Search size={18} />
              )}
              {resultState === "loading" ? "Consultando..." : "CONSULTAR"}
            </button>
            <button type="button" onClick={handleReset} className="btn-ghost">
              <RotateCcw size={16} /> Limpiar
            </button>
          </div>
        </form>

        {/* Results */}
        {resultState === "success" && deuda && (
          <div className="card p-6 md:p-8 border-l-4 border-l-success-500 animate-slide-up">
            <div className="flex items-center gap-2 text-success-500 mb-4">
              <CheckCircle2 size={20} />
              <span className="font-heading font-semibold">Deuda encontrada</span>
            </div>

            {deuda.titular && (
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                Titular: <span className="font-semibold text-neutral-800 dark:text-neutral-200">{deuda.titular}</span>
              </p>
            )}

            <div className="text-center py-4 mb-6 rounded-xl bg-primary-50 dark:bg-primary-900/20">
              <p className="text-sm text-neutral-500 mb-1">Deuda Total</p>
              <p className="text-4xl font-heading font-extrabold text-primary-500">
                {formatCurrency(deuda.deuda_total)}
              </p>
            </div>

            {/* Detail table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <th className="text-left py-3 font-heading font-semibold text-neutral-600">Concepto</th>
                    <th className="text-left py-3 font-heading font-semibold text-neutral-600">Vencimiento</th>
                    <th className="text-right py-3 font-heading font-semibold text-neutral-600">Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {deuda.detalles.map((d, i) => (
                    <tr key={i} className="border-b border-neutral-100 dark:border-neutral-800">
                      <td className="py-3 text-neutral-800 dark:text-neutral-200">{d.concepto}</td>
                      <td className="py-3 text-neutral-600 dark:text-neutral-400 font-mono text-xs">
                        {formatShortDate(d.vencimiento)}
                      </td>
                      <td className="py-3 text-right font-mono font-semibold text-neutral-800 dark:text-neutral-200">
                        {formatCurrency(d.monto)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <button className="btn-primary flex-1">
                <FileDown size={16} /> Descargar PDF
              </button>
              <a href="/contacto" className="btn-secondary">
                <Phone size={16} /> Contactar
              </a>
            </div>
          </div>
        )}

        {resultState === "no-debt" && (
          <div className="card p-6 md:p-8 border-l-4 border-l-success-500 text-center animate-slide-up">
            <CheckCircle2 size={48} className="text-success-500 mx-auto mb-4" />
            <h3 className="font-heading font-bold text-xl text-neutral-900 dark:text-white mb-2">
              ¡Sin deuda!
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              No tenés deuda registrada en la municipalidad.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button onClick={handleReset} className="btn-secondary">
                <RotateCcw size={16} /> Volver a consultar
              </button>
            </div>
          </div>
        )}

        {resultState === "error" && (
          <div className="card p-6 md:p-8 border-l-4 border-l-error-500 animate-slide-up">
            <div className="flex items-center gap-2 text-error-500 mb-4">
              <XCircle size={20} />
              <span className="font-heading font-semibold">Error en consulta</span>
            </div>
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              No encontramos registros con esos datos. Verificá e intentá de nuevo.
            </p>
            <p className="text-sm text-neutral-500 mb-6">
              ¿Necesitás ayuda?
            </p>
            <a href="/contacto" className="btn-accent">
              <Phone size={16} /> Contactar Tesorería
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
