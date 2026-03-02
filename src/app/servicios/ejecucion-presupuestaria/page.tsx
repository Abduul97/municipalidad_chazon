"use client";

import { useState, useMemo } from "react";
import {
  BarChart3, Search, RotateCcw, Download, Printer, AlertCircle,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Cell,
} from "recharts";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Spinner from "@/components/ui/Spinner";
import { formatCurrency } from "@/lib/utils";
import type { EjecucionItem } from "@/types";

const YEARS = ["2026", "2025", "2024"];

const ENTIDADES = [
  { value: "", label: "Todas las entidades" },
  { value: "gobierno", label: "Secretaría de Gobierno" },
  { value: "hacienda", label: "Secretaría de Hacienda" },
  { value: "salud", label: "Área de Salud" },
  { value: "obras", label: "Obras Públicas" },
  { value: "cultura", label: "Cultura y Educación" },
];

const TIPOS_CUENTA = [
  { value: "", label: "Todos" },
  { value: "gastos", label: "Gastos" },
  { value: "ingresos", label: "Ingresos" },
];

const MOCK_DATA: EjecucionItem[] = [
  { concepto: "Salarios y cargas sociales", presupuesto: 500000, ejecutado: 450000, porcentaje: 90 },
  { concepto: "Servicios públicos", presupuesto: 200000, ejecutado: 180000, porcentaje: 90 },
  { concepto: "Inversión en infraestructura", presupuesto: 300000, ejecutado: 100000, porcentaje: 33.3 },
  { concepto: "Mantenimiento", presupuesto: 150000, ejecutado: 140000, porcentaje: 93.3 },
  { concepto: "Otros gastos corrientes", presupuesto: 100000, ejecutado: 60000, porcentaje: 60 },
];

export default function EjecucionPresupuestariaPage() {
  const [year, setYear] = useState("2026");
  const [entidad, setEntidad] = useState("");
  const [tipoCuenta, setTipoCuenta] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [data, setData] = useState<EjecucionItem[]>([]);

  const totals = useMemo(() => {
    const totalPresupuesto = data.reduce((acc, d) => acc + d.presupuesto, 0);
    const totalEjecutado = data.reduce((acc, d) => acc + d.ejecutado, 0);
    const porcentajePromedio = totalPresupuesto > 0
      ? (totalEjecutado / totalPresupuesto) * 100
      : 0;
    return { totalPresupuesto, totalEjecutado, porcentajePromedio };
  }, [data]);

  const handleConsultar = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setData(MOCK_DATA);
    setShowResults(true);
    setLoading(false);
  };

  const handleReset = () => {
    setYear("2026");
    setEntidad("");
    setTipoCuenta("");
    setShowResults(false);
    setData([]);
  };

  const handleDownloadCSV = () => {
    const headers = "Concepto,Presupuesto,Ejecutado,Porcentaje\n";
    const rows = data
      .map((d) => `"${d.concepto}",${d.presupuesto},${d.ejecutado},${d.porcentaje}%`)
      .join("\n");
    const totalsRow = `"TOTAL",${totals.totalPresupuesto},${totals.totalEjecutado},${totals.porcentajePromedio.toFixed(1)}%`;
    const csv = headers + rows + "\n" + totalsRow;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ejecucion-presupuestaria-${year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const barColor = (pct: number) => {
    if (pct >= 80) return "#27AE60";
    if (pct >= 50) return "#E67E22";
    return "#E74C3C";
  };

  return (
    <div className="section-container pb-16">
      <Breadcrumb
        items={[
          { label: "Servicios", href: "/#servicios" },
          { label: "Ejecución Presupuestaria" },
        ]}
      />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center mx-auto mb-4">
            <BarChart3 size={28} />
          </div>
          <h1 className="text-3xl md:text-4xl text-neutral-900 dark:text-white mb-2">
            Ejecución Presupuestaria
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Consultá la ejecución del presupuesto municipal por año y entidad.
          </p>
        </div>

        {/* Filters */}
        <div className="card p-6 md:p-8 mb-6">
          <h3 className="font-heading font-bold text-lg text-neutral-900 dark:text-white mb-5">
            Filtros de consulta
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="label-field">Año</label>
              <select
                className="input-field"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-field">Entidad</label>
              <select
                className="input-field"
                value={entidad}
                onChange={(e) => setEntidad(e.target.value)}
              >
                {ENTIDADES.map((e) => (
                  <option key={e.value} value={e.value}>{e.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-field">Tipo de cuenta</label>
              <select
                className="input-field"
                value={tipoCuenta}
                onChange={(e) => setTipoCuenta(e.target.value)}
              >
                {TIPOS_CUENTA.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={handleConsultar}
              disabled={loading}
              className="btn-primary flex-1"
            >
              {loading ? <Spinner size="sm" /> : <Search size={18} />}
              {loading ? "Consultando..." : "CONSULTAR"}
            </button>
            <button onClick={handleReset} className="btn-ghost">
              <RotateCcw size={16} /> Limpiar
            </button>
          </div>
        </div>

        {/* Results */}
        {showResults && data.length > 0 && (
          <div className="space-y-6 animate-slide-up">
            {/* Summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="card p-5 text-center">
                <p className="text-xs text-neutral-500 font-heading uppercase tracking-wide mb-1">
                  Presupuesto Total
                </p>
                <p className="text-2xl font-heading font-extrabold text-primary-500">
                  {formatCurrency(totals.totalPresupuesto)}
                </p>
              </div>
              <div className="card p-5 text-center">
                <p className="text-xs text-neutral-500 font-heading uppercase tracking-wide mb-1">
                  Total Ejecutado
                </p>
                <p className="text-2xl font-heading font-extrabold text-accent-500">
                  {formatCurrency(totals.totalEjecutado)}
                </p>
              </div>
              <div className="card p-5 text-center">
                <p className="text-xs text-neutral-500 font-heading uppercase tracking-wide mb-1">
                  Ejecución Promedio
                </p>
                <p className="text-2xl font-heading font-extrabold text-success-500">
                  {totals.porcentajePromedio.toFixed(1)}%
                </p>
              </div>
            </div>

            {/* Table */}
            <div className="card overflow-hidden">
              <div className="p-5 border-b border-neutral-100 dark:border-neutral-700">
                <h3 className="font-heading font-bold text-lg text-neutral-900 dark:text-white">
                  Detalle ({data.length} conceptos)
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-neutral-50 dark:bg-neutral-800">
                      <th className="text-left py-3 px-5 font-heading font-semibold text-neutral-600">
                        Concepto
                      </th>
                      <th className="text-right py-3 px-5 font-heading font-semibold text-neutral-600">
                        Presupuesto
                      </th>
                      <th className="text-right py-3 px-5 font-heading font-semibold text-neutral-600">
                        Ejecutado
                      </th>
                      <th className="text-right py-3 px-5 font-heading font-semibold text-neutral-600">
                        %
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((item, i) => (
                      <tr
                        key={i}
                        className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                      >
                        <td className="py-3 px-5 text-neutral-800 dark:text-neutral-200">
                          {item.concepto}
                        </td>
                        <td className="py-3 px-5 text-right font-mono text-neutral-600 dark:text-neutral-400">
                          {formatCurrency(item.presupuesto)}
                        </td>
                        <td className="py-3 px-5 text-right font-mono font-semibold text-neutral-800 dark:text-neutral-200">
                          {formatCurrency(item.ejecutado)}
                        </td>
                        <td className="py-3 px-5 text-right">
                          <span
                            className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-heading font-semibold"
                            style={{
                              backgroundColor:
                                item.porcentaje >= 80
                                  ? "#E8F5E9"
                                  : item.porcentaje >= 50
                                  ? "#FFF8E1"
                                  : "#FEF2F2",
                              color:
                                item.porcentaje >= 80
                                  ? "#1B5E20"
                                  : item.porcentaje >= 50
                                  ? "#E65100"
                                  : "#B71C1C",
                            }}
                          >
                            {item.porcentaje.toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                    {/* Total row */}
                    <tr className="bg-primary-50 dark:bg-primary-900/20 font-semibold">
                      <td className="py-3 px-5 font-heading text-primary-700 dark:text-primary-300">
                        TOTAL
                      </td>
                      <td className="py-3 px-5 text-right font-mono text-primary-600">
                        {formatCurrency(totals.totalPresupuesto)}
                      </td>
                      <td className="py-3 px-5 text-right font-mono text-primary-600">
                        {formatCurrency(totals.totalEjecutado)}
                      </td>
                      <td className="py-3 px-5 text-right">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-heading font-bold bg-primary-100 text-primary-700">
                          {totals.porcentajePromedio.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Chart */}
            <div className="card p-5 md:p-6">
              <h3 className="font-heading font-bold text-lg text-neutral-900 dark:text-white mb-4">
                Presupuesto vs Ejecución
              </h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={data.map((d) => ({
                      name: d.concepto.length > 18
                        ? d.concepto.substring(0, 18) + "..."
                        : d.concepto,
                      Presupuesto: d.presupuesto,
                      Ejecutado: d.ejecutado,
                      pct: d.porcentaje,
                    }))}
                    margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E9ECEF" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11, fill: "#6C757D" }}
                      tickLine={false}
                      axisLine={{ stroke: "#DEE2E6" }}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#6C757D" }}
                      tickLine={false}
                      axisLine={{ stroke: "#DEE2E6" }}
                      tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
                    />
                    <Tooltip
                      formatter={(value) => typeof value === "number" ? formatCurrency(value) : value}
                      contentStyle={{
                        borderRadius: "8px",
                        border: "1px solid #E9ECEF",
                        fontSize: "13px",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "13px" }} />
                    <Bar dataKey="Presupuesto" fill="#C62828" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Ejecutado" radius={[4, 4, 0, 0]}>
                      {data.map((item, i) => (
                        <Cell key={i} fill={barColor(item.porcentaje)} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button onClick={handleDownloadCSV} className="btn-primary">
                <Download size={16} /> Descargar CSV
              </button>
              <button
                onClick={() => window.print()}
                className="btn-secondary"
              >
                <Printer size={16} /> Imprimir
              </button>
            </div>
          </div>
        )}

        {showResults && data.length === 0 && !loading && (
          <div className="card p-8 text-center animate-slide-up">
            <AlertCircle size={48} className="text-neutral-400 mx-auto mb-4" />
            <h3 className="font-heading font-bold text-xl text-neutral-900 dark:text-white mb-2">
              Sin resultados
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              No se encontraron datos para los filtros seleccionados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
