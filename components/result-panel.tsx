"use client"

import { useEffect, useState } from "react"
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts"
import type { ProductResult } from "@/lib/types"

interface ResultPanelProps {
  result: ProductResult
}

export function ResultPanel({ result }: ResultPanelProps) {
  const [animatedScore, setAnimatedScore] = useState(0)

  useEffect(() => {
    let current = 0
    const target = result.overallScore
    const step = target / 40
    const interval = setInterval(() => {
      current += step
      if (current >= target) {
        current = target
        clearInterval(interval)
      }
      setAnimatedScore(Math.round(current))
    }, 25)
    return () => clearInterval(interval)
  }, [result.overallScore])

  const radarData = [
    { subject: "Finanzas", value: result.financeScore, fullMark: 100 },
    { subject: "Mercado", value: result.marketScore, fullMark: 100 },
    { subject: "Marketing", value: result.marketingScore, fullMark: 100 },
    { subject: "Logistica", value: result.logisticsScore, fullMark: 100 },
  ]

  const getRiskColor = (risk: number) => {
    if (risk < 30) return { text: "text-chart-1", bg: "bg-chart-1", label: "Bajo" }
    if (risk < 60) return { text: "text-chart-3", bg: "bg-chart-3", label: "Moderado" }
    return { text: "text-chart-4", bg: "bg-chart-4", label: "Alto" }
  }

  const getScoreColor = (score: number) => {
    if (score >= 75) return "text-chart-1"
    if (score >= 50) return "text-chart-3"
    return "text-chart-4"
  }

  const risk = getRiskColor(result.riskIndex)

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      {/* Overall Score Header */}
      <div className="bg-secondary/50 p-6 text-center border-b border-border">
        <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wider font-medium">Puntuacion General</p>
        <div className={`text-6xl md:text-7xl font-bold ${getScoreColor(result.overallScore)} animate-count-up`}>
          {animatedScore}
        </div>
        <p className="text-xs text-muted-foreground mt-1">de 100 puntos</p>
      </div>

      <div className="p-6">
        {/* Radar Chart */}
        <div className="mb-6">
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
              <PolarGrid stroke="#1e3a5f" strokeWidth={0.5} />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "#94a3b8", fontSize: 12 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fill: "#64748b", fontSize: 10 }}
                axisLine={false}
              />
              <Radar
                name="Score"
                dataKey="value"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Score Breakdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Finanzas", score: result.financeScore, weight: "35%", color: "bg-chart-1" },
            { label: "Mercado", score: result.marketScore, weight: "25%", color: "bg-chart-2" },
            { label: "Marketing", score: result.marketingScore, weight: "25%", color: "bg-chart-3" },
            { label: "Logistica", score: result.logisticsScore, weight: "15%", color: "bg-chart-5" },
          ].map((item) => (
            <div key={item.label} className="bg-secondary/50 rounded-xl p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">
                {item.label} ({item.weight})
              </p>
              <p className={`text-2xl font-bold ${getScoreColor(item.score)}`}>{item.score}</p>
              <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                <div
                  className={`h-1.5 rounded-full transition-all duration-1000 ${item.color}`}
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Financial Details */}
        <div className="bg-secondary/30 rounded-xl p-4 mb-6">
          <h4 className="font-semibold text-foreground text-sm mb-3">Detalle Financiero</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
            <div>
              <p className="text-xs text-muted-foreground">Margen Optimista</p>
              <p className="text-lg font-bold text-chart-1">{result.margins.optimistic}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Margen Realista</p>
              <p className="text-lg font-bold text-chart-3">{result.margins.realistic}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Margen Pesimista</p>
              <p className="text-lg font-bold text-chart-4">{result.margins.pessimistic}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Punto de Equilibrio</p>
              <p className="text-lg font-bold text-chart-2">{result.breakEven} ventas</p>
            </div>
          </div>
        </div>

        {/* Risk Indicator */}
        <div className="bg-secondary/30 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground text-sm">Indice de Riesgo</h4>
            <span className={`text-sm font-bold ${risk.text}`}>{risk.label} ({result.riskIndex}/100)</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-1000 ${risk.bg}`}
              style={{ width: `${result.riskIndex}%` }}
            />
          </div>
        </div>

        {/* Recommendation */}
        <div className={`rounded-xl p-5 border ${
          result.overallScore >= 75 ? "bg-chart-1/10 border-chart-1/30" :
          result.overallScore >= 50 ? "bg-chart-3/10 border-chart-3/30" :
          "bg-chart-4/10 border-chart-4/30"
        }`}>
          <h4 className={`font-bold text-lg mb-2 ${getScoreColor(result.overallScore)}`}>
            {result.recommendation}
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {result.advice}
          </p>
        </div>
      </div>
    </div>
  )
}
