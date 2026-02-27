"use client"

import { useState } from "react"
import { ArrowRight, XCircle, CheckCircle2 } from "lucide-react"
import type { FilterAnswers } from "@/lib/types"

const questions = [
  "Resuelve un problema claro y especifico?",
  "Se entiende el beneficio en menos de 3 segundos?",
  "Tiene potencial de margen bruto mayor al 30%?",
  "Es facil de demostrar en video?",
  "No es fragil ni riesgoso de enviar?",
  "Hay suficiente stock disponible?",
  "No esta completamente saturado en anuncios?",
]

const options: { label: string; value: "si" | "dudoso" | "no"; color: string }[] = [
  { label: "Si", value: "si", color: "bg-primary text-primary-foreground" },
  { label: "Dudoso", value: "dudoso", color: "bg-chart-3 text-background" },
  { label: "No", value: "no", color: "bg-destructive text-destructive-foreground" },
]

interface FiltroRapidoProps {
  answers: FilterAnswers
  onAnswersChange: (answers: FilterAnswers) => void
  onGoToAnalysis: () => void
}

export function FiltroRapido({ answers, onAnswersChange, onGoToAnalysis }: FiltroRapidoProps) {
  const [showResult, setShowResult] = useState(false)

  const handleSelect = (questionIndex: number, value: "si" | "dudoso" | "no") => {
    const newAnswers = { ...answers, [questionIndex]: value }
    onAnswersChange(newAnswers)
  }

  const allAnswered = questions.every((_, i) => answers[i] !== null && answers[i] !== undefined)

  const noCount = Object.values(answers).filter((v) => v === "no").length
  const passed = noCount < 2

  const handleEvaluate = () => {
    if (allAnswered) {
      setShowResult(true)
    }
  }

  const totalScore = Object.values(answers).reduce((acc, v) => {
    if (v === "si") return acc + 2
    if (v === "dudoso") return acc + 1
    return acc
  }, 0)

  return (
    <section className="min-h-screen px-4 py-20 md:py-24">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Filtro Rapido</h2>
          <p className="text-muted-foreground leading-relaxed">
            Fase 1: Descarta productos que no valen la pena investigar
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {questions.map((q, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl p-5 transition-all duration-300 hover:border-primary/20 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <p className="text-foreground font-medium mb-4 leading-relaxed">
                <span className="text-primary font-bold mr-2">{i + 1}.</span>
                {q}
              </p>
              <div className="flex gap-2">
                {options.map((opt) => {
                  const isSelected = answers[i] === opt.value
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleSelect(i, opt.value)}
                      className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer border ${
                        isSelected
                          ? `${opt.color} border-transparent shadow-md scale-105`
                          : "bg-secondary text-secondary-foreground border-border hover:border-muted-foreground/30"
                      }`}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Score indicator */}
        {allAnswered && !showResult && (
          <div className="mt-6 text-center animate-fade-in-up">
            <p className="text-muted-foreground text-sm mb-3">
              Puntuacion: {totalScore} / {questions.length * 2}
            </p>
            <button
              onClick={handleEvaluate}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer"
            >
              Evaluar Filtro
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Result cards */}
        {showResult && (
          <div className="mt-8 animate-fade-in-up">
            {!passed ? (
              <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-6 text-center">
                <XCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
                <h3 className="text-xl font-bold text-destructive mb-2">
                  Producto descartado en fase inicial
                </h3>
                <p className="text-destructive/80 leading-relaxed">
                  No se recomienda invertir mas tiempo en este producto. Tiene {noCount} respuestas negativas.
                </p>
                <button
                  onClick={() => {
                    setShowResult(false)
                    onAnswersChange({})
                  }}
                  className="mt-4 px-6 py-2.5 bg-secondary text-secondary-foreground rounded-xl font-medium transition-all duration-300 hover:bg-secondary/80 cursor-pointer"
                >
                  Evaluar otro producto
                </button>
              </div>
            ) : (
              <div className="bg-primary/10 border border-primary/30 rounded-2xl p-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-primary mb-2">
                  Producto pasa el filtro inicial
                </h3>
                <p className="text-primary/80 leading-relaxed mb-4">
                  Se recomienda proceder con el analisis profesional. Puntuacion: {totalScore}/{questions.length * 2}
                </p>
                <button
                  onClick={onGoToAnalysis}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer"
                >
                  Ir al Analisis Profesional
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
