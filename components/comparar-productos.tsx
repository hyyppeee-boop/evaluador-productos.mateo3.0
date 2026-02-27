"use client"

import { useState } from "react"
import { Trash2, Upload, AlertCircle, Trophy, ShieldCheck } from "lucide-react"
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"
import type { SavedProduct } from "@/lib/types"
import { deleteProduct as removeProduct } from "@/lib/store"

interface CompararProductosProps {
  products: SavedProduct[]
  onLoadProduct: (product: SavedProduct) => void
  onRefresh: () => void
}

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"]

export function CompararProductos({ products, onLoadProduct, onRefresh }: CompararProductosProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const handleDelete = (id: string) => {
    removeProduct(id)
    setDeleteConfirm(null)
    onRefresh()
  }

  const bestFinancial = products.length >= 2
    ? products.reduce((best, p) => (p.result.financeScore > best.result.financeScore ? p : best))
    : null

  const lowestRisk = products.length >= 2
    ? products.reduce((best, p) => (p.result.riskIndex < best.result.riskIndex ? p : best))
    : null

  const barData = products.map((p) => ({
    name: p.name.length > 12 ? p.name.slice(0, 12) + "..." : p.name,
    "Puntuacion General": p.result.overallScore,
  }))

  const radarData = [
    { subject: "Finanzas" },
    { subject: "Mercado" },
    { subject: "Marketing" },
    { subject: "Logistica" },
  ].map((item) => {
    const entry: Record<string, string | number> = { subject: item.subject }
    products.forEach((p) => {
      const key = p.name.length > 10 ? p.name.slice(0, 10) + "..." : p.name
      switch (item.subject) {
        case "Finanzas": entry[key] = p.result.financeScore; break
        case "Mercado": entry[key] = p.result.marketScore; break
        case "Marketing": entry[key] = p.result.marketingScore; break
        case "Logistica": entry[key] = p.result.logisticsScore; break
      }
    })
    return entry
  })

  return (
    <section className="min-h-screen px-4 py-20 md:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Comparar Productos</h2>
          <p className="text-muted-foreground leading-relaxed">
            Compara tus productos guardados lado a lado
          </p>
        </div>

        {/* Product List */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4">Productos Guardados ({products.length})</h3>
          {products.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-10 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No hay productos guardados aun.</p>
              <p className="text-sm text-muted-foreground/70 mt-1">
                Usa el Analisis Profesional para evaluar y guardar productos.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-card border border-border rounded-2xl p-4 flex flex-col md:flex-row md:items-center gap-4 transition-all duration-300 hover:border-primary/20"
                >
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{p.name}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Guardado: {p.date}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Score</p>
                      <p className={`text-lg font-bold ${
                        p.result.overallScore >= 75 ? "text-chart-1" :
                        p.result.overallScore >= 50 ? "text-chart-3" : "text-chart-4"
                      }`}>{p.result.overallScore}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Riesgo</p>
                      <p className={`text-lg font-bold ${
                        p.result.riskIndex < 30 ? "text-chart-1" :
                        p.result.riskIndex < 60 ? "text-chart-3" : "text-chart-4"
                      }`}>{p.result.riskIndex}</p>
                    </div>
                    <button
                      onClick={() => onLoadProduct(p)}
                      className="px-3 py-2 bg-chart-2/10 text-chart-2 rounded-xl text-sm font-medium hover:bg-chart-2/20 transition-colors cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(p.id)}
                      className="px-3 py-2 bg-destructive/10 text-destructive rounded-xl text-sm font-medium hover:bg-destructive/20 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Comparison Charts */}
        {products.length >= 2 && (
          <>
            {/* Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {bestFinancial && (
                <div className="bg-chart-1/10 border border-chart-1/20 rounded-2xl p-5 flex items-center gap-4">
                  <Trophy className="w-8 h-8 text-chart-1 shrink-0" />
                  <div>
                    <p className="text-xs text-chart-1 font-medium uppercase tracking-wider">Mejor Potencial Financiero</p>
                    <p className="text-foreground font-bold">{bestFinancial.name}</p>
                    <p className="text-sm text-muted-foreground">Score financiero: {bestFinancial.result.financeScore}</p>
                  </div>
                </div>
              )}
              {lowestRisk && (
                <div className="bg-chart-2/10 border border-chart-2/20 rounded-2xl p-5 flex items-center gap-4">
                  <ShieldCheck className="w-8 h-8 text-chart-2 shrink-0" />
                  <div>
                    <p className="text-xs text-chart-2 font-medium uppercase tracking-wider">Menor Riesgo</p>
                    <p className="text-foreground font-bold">{lowestRisk.name}</p>
                    <p className="text-sm text-muted-foreground">Indice de riesgo: {lowestRisk.result.riskIndex}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Bar Chart */}
            <div className="bg-card border border-border rounded-2xl p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Comparacion de Puntuacion General</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" />
                  <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111827",
                      border: "1px solid #1e3a5f",
                      borderRadius: "12px",
                      color: "#e2e8f0",
                    }}
                  />
                  <Bar
                    dataKey="Puntuacion General"
                    fill="#10b981"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Radar Overlay */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Comparacion Radar</h3>
              <ResponsiveContainer width="100%" height={350}>
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#1e3a5f" strokeWidth={0.5} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} />
                  {products.map((p, i) => {
                    const key = p.name.length > 10 ? p.name.slice(0, 10) + "..." : p.name
                    return (
                      <Radar
                        key={p.id}
                        name={p.name}
                        dataKey={key}
                        stroke={COLORS[i % COLORS.length]}
                        fill={COLORS[i % COLORS.length]}
                        fillOpacity={0.1}
                        strokeWidth={2}
                      />
                    )
                  })}
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {products.length === 1 && (
          <div className="bg-card border border-border rounded-2xl p-10 text-center">
            <AlertCircle className="w-12 h-12 text-chart-3 mx-auto mb-4" />
            <p className="text-foreground font-medium">Necesitas al menos 2 productos guardados para comparar.</p>
            <p className="text-sm text-muted-foreground mt-1">
              Evalua y guarda otro producto en el Analisis Profesional.
            </p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-sm animate-fade-in-up">
            <h3 className="text-xl font-bold text-foreground mb-2">Eliminar Producto</h3>
            <p className="text-muted-foreground mb-6">
              Esta seguro? Esta accion no se puede deshacer.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-3 bg-secondary text-secondary-foreground rounded-xl font-medium transition-colors duration-200 hover:bg-secondary/80 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 px-4 py-3 bg-destructive text-destructive-foreground rounded-xl font-medium transition-all duration-200 hover:scale-105 cursor-pointer"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
