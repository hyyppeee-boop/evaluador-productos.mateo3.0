"use client"

import { useState, useEffect, useCallback } from "react"
import { DollarSign, Globe, Megaphone, Truck, Save, Loader2, CheckCircle2 } from "lucide-react"
import { ScoreSlider } from "./score-slider"
import { ResultPanel } from "./result-panel"
import { calculateOverallResult } from "@/lib/calculations"
import { saveProduct } from "@/lib/store"
import type {
  FinanceInputs,
  MarketScores,
  MarketingScores,
  LogisticsScores,
  ProductResult,
  FilterAnswers,
} from "@/lib/types"

interface AnalisisProfesionalProps {
  filterAnswers: FilterAnswers
  financeInputs: FinanceInputs
  onFinanceChange: (inputs: FinanceInputs) => void
  marketScores: MarketScores
  onMarketChange: (scores: MarketScores) => void
  marketingScores: MarketingScores
  onMarketingChange: (scores: MarketingScores) => void
  logisticsScores: LogisticsScores
  onLogisticsChange: (scores: LogisticsScores) => void
  onProductSaved: () => void
}

export function AnalisisProfesional({
  filterAnswers,
  financeInputs,
  onFinanceChange,
  marketScores,
  onMarketChange,
  marketingScores,
  onMarketingChange,
  logisticsScores,
  onLogisticsChange,
  onProductSaved,
}: AnalisisProfesionalProps) {
  const [result, setResult] = useState<ProductResult | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [isCalculating, setIsCalculating] = useState(false)
  const [saveName, setSaveName] = useState("")
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleFinanceField = (field: keyof FinanceInputs, value: string) => {
    const num = parseFloat(value) || 0
    onFinanceChange({ ...financeInputs, [field]: num })
  }

  const handleCalculate = useCallback(() => {
    setIsCalculating(true)
    setShowResult(false)

    setTimeout(() => {
      const res = calculateOverallResult(financeInputs, marketScores, marketingScores, logisticsScores)
      setResult(res)
      setIsCalculating(false)
      setShowResult(true)
    }, 1500)
  }, [financeInputs, marketScores, marketingScores, logisticsScores])

  const handleSave = () => {
    if (!saveName.trim() || !result) return
    const product = {
      id: `prod_${Date.now()}`,
      name: saveName.trim(),
      date: new Date().toLocaleDateString("es-ES"),
      filterAnswers,
      financeInputs,
      marketScores,
      marketingScores,
      logisticsScores,
      result,
    }
    saveProduct(product)
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      setShowSaveModal(false)
      setSaveName("")
      onProductSaved()
    }, 1500)
  }

  useEffect(() => {
    setShowResult(false)
    setResult(null)
  }, [financeInputs, marketScores, marketingScores, logisticsScores])

  return (
    <section className="min-h-screen px-4 py-20 md:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Analisis Profesional</h2>
          <p className="text-muted-foreground leading-relaxed">
            Fase 2: Evaluacion detallada en 4 dimensiones clave
          </p>
        </div>

        {/* Block 1 - Finanzas (35%) */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-chart-1/10 rounded-xl flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-chart-1" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg">Finanzas</h3>
              <p className="text-xs text-muted-foreground">Peso: 35%</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { key: "costProduct" as const, label: "Costo del producto ($)", placeholder: "ej: 8.50" },
              { key: "salePrice" as const, label: "Precio estimado de venta ($)", placeholder: "ej: 29.99" },
              { key: "shippingMin" as const, label: "Envio estimado minimo ($)", placeholder: "ej: 2.00" },
              { key: "shippingMax" as const, label: "Envio estimado maximo ($)", placeholder: "ej: 5.00" },
              { key: "testBudget" as const, label: "Presupuesto estimado de test ($)", placeholder: "ej: 200" },
            ].map((field) => (
              <div key={field.key} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-foreground">{field.label}</label>
                <input
                  type="number"
                  inputMode="decimal"
                  value={financeInputs[field.key] || ""}
                  onChange={(e) => handleFinanceField(field.key, e.target.value)}
                  onWheel={(e) => e.currentTarget.blur()}
                  placeholder={field.placeholder}
                  className="bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 outline-none"
                />
              </div>
            ))}
          </div>

          {/* Margin preview */}
          {financeInputs.salePrice > 0 && financeInputs.costProduct > 0 && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  label: "Margen Optimista",
                  value: (((financeInputs.salePrice - financeInputs.costProduct - financeInputs.shippingMin) / financeInputs.salePrice) * 100),
                  color: "text-chart-1",
                },
                {
                  label: "Margen Realista",
                  value: (((financeInputs.salePrice - financeInputs.costProduct - (financeInputs.shippingMin + financeInputs.shippingMax) / 2) / financeInputs.salePrice) * 100),
                  color: "text-chart-3",
                },
                {
                  label: "Margen Pesimista",
                  value: (((financeInputs.salePrice - financeInputs.costProduct - financeInputs.shippingMax) / financeInputs.salePrice) * 100),
                  color: "text-chart-4",
                },
              ].map((m) => (
                <div key={m.label} className="bg-secondary/50 rounded-xl p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">{m.label}</p>
                  <p className={`text-lg font-bold ${m.color}`}>{m.value.toFixed(1)}%</p>
                  <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-700 ${
                        m.value >= 30 ? "bg-chart-1" : m.value >= 15 ? "bg-chart-3" : "bg-chart-4"
                      }`}
                      style={{ width: `${Math.max(0, Math.min(100, m.value))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Block 2 - Mercado (25%) */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-chart-2/10 rounded-xl flex items-center justify-center">
              <Globe className="w-5 h-5 text-chart-2" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg">Mercado</h3>
              <p className="text-xs text-muted-foreground">Peso: 25%</p>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <ScoreSlider label="Tendencia del mercado" value={marketScores.trend} onChange={(v) => onMarketChange({ ...marketScores, trend: v })} hint="1 = en declive, 5 = alta tendencia" />
            <ScoreSlider label="Nivel de competencia" value={marketScores.competition} onChange={(v) => onMarketChange({ ...marketScores, competition: v })} hint="1 = poca competencia, 5 = muy saturado" />
            <ScoreSlider label="Audiencia apasionada" value={marketScores.audience} onChange={(v) => onMarketChange({ ...marketScores, audience: v })} hint="1 = sin comunidad, 5 = comunidad activa" />
            <ScoreSlider label="Capacidad de diferenciacion" value={marketScores.differentiation} onChange={(v) => onMarketChange({ ...marketScores, differentiation: v })} hint="1 = imposible, 5 = muchas opciones" />
          </div>
        </div>

        {/* Block 3 - Marketing (25%) */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-chart-3/10 rounded-xl flex items-center justify-center">
              <Megaphone className="w-5 h-5 text-chart-3" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg">Marketing</h3>
              <p className="text-xs text-muted-foreground">Peso: 25%</p>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <ScoreSlider label="Wow factor" value={marketingScores.wowFactor} onChange={(v) => onMarketingChange({ ...marketingScores, wowFactor: v })} hint="1 = comun, 5 = impactante" />
            <ScoreSlider label="Cantidad de angulos posibles" value={marketingScores.angles} onChange={(v) => onMarketingChange({ ...marketingScores, angles: v })} hint="1 = un solo angulo, 5 = muchos angulos" />
            <ScoreSlider label="Facilidad para UGC" value={marketingScores.ugc} onChange={(v) => onMarketingChange({ ...marketingScores, ugc: v })} hint="1 = dificil, 5 = muy facil" />
            <ScoreSlider label="Potencial de branding" value={marketingScores.branding} onChange={(v) => onMarketingChange({ ...marketingScores, branding: v })} hint="1 = imposible, 5 = alto potencial" />
            <ScoreSlider label="Potencial de recompra" value={marketingScores.repurchase} onChange={(v) => onMarketingChange({ ...marketingScores, repurchase: v })} hint="1 = compra unica, 5 = alta recompra" />
          </div>
        </div>

        {/* Block 4 - Logistica (15%) */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-chart-5/10 rounded-xl flex items-center justify-center">
              <Truck className="w-5 h-5 text-chart-5" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg">Logistica y Riesgo</h3>
              <p className="text-xs text-muted-foreground">Peso: 15%</p>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <ScoreSlider label="Confiabilidad proveedor" value={logisticsScores.supplierReliability} onChange={(v) => onLogisticsChange({ ...logisticsScores, supplierReliability: v })} hint="1 = poco confiable, 5 = muy confiable" />
            <ScoreSlider label="Tiempo de envio" value={logisticsScores.shippingTime} onChange={(v) => onLogisticsChange({ ...logisticsScores, shippingTime: v })} hint="1 = muy lento, 5 = rapido" />
            <ScoreSlider label="Riesgo devoluciones" value={logisticsScores.returnRisk} onChange={(v) => onLogisticsChange({ ...logisticsScores, returnRisk: v })} hint="1 = bajo riesgo, 5 = alto riesgo" />
            <ScoreSlider label="Complejidad operativa" value={logisticsScores.operationalComplexity} onChange={(v) => onLogisticsChange({ ...logisticsScores, operationalComplexity: v })} hint="1 = simple, 5 = muy complejo" />
          </div>
        </div>

        {/* Calculate button */}
        <div className="sticky bottom-20 md:bottom-4 z-40 flex flex-col items-center gap-3">
          <button
            onClick={handleCalculate}
            disabled={isCalculating}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-10 py-4 rounded-xl font-semibold text-lg shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isCalculating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Calculando...
              </>
            ) : (
              "Calcular Resultado Final"
            )}
          </button>
        </div>

        {/* Result Panel */}
        {showResult && result && (
          <div className="mt-8 animate-fade-in-up">
            <ResultPanel result={result} />

            {/* Save button */}
            <div className="mt-6 text-center">
              <button
                onClick={() => setShowSaveModal(true)}
                className="inline-flex items-center gap-2 bg-chart-2 text-foreground px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Guardar Producto
              </button>
            </div>
          </div>
        )}

        {/* Save Modal */}
        {showSaveModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
            <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-md animate-fade-in-up">
              {saved ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground">Producto guardado</h3>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-foreground mb-4">Guardar Producto</h3>
                  <input
                    type="text"
                    value={saveName}
                    onChange={(e) => setSaveName(e.target.value)}
                    placeholder="Nombre del producto..."
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 outline-none mb-4"
                    autoFocus
                  />
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowSaveModal(false)}
                      className="flex-1 px-4 py-3 bg-secondary text-secondary-foreground rounded-xl font-medium transition-colors duration-200 hover:bg-secondary/80 cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={!saveName.trim()}
                      className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-xl font-medium transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Guardar
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
