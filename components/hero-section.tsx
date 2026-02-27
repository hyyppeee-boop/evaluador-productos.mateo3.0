"use client"

import { ArrowRight, Target, TrendingUp, Shield } from "lucide-react"

interface HeroSectionProps {
  onStart: () => void
}

export function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 md:py-0 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-chart-2/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto text-center animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-8">
          <Target className="w-4 h-4" />
          <span>Herramienta Profesional de Dropshipping</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
          {"Evalua si tu producto realmente puede ser "}
          <span className="text-primary">ganador</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
          Herramienta profesional para filtrar y analizar productos antes de lanzarlos en Meta Ads.
        </p>

        <button
          onClick={onStart}
          className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-pulse-glow cursor-pointer"
        >
          Comenzar Evaluacion
          <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>

      {/* Feature cards */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 mt-16 max-w-4xl mx-auto w-full px-4">
        {[
          {
            icon: Filter,
            title: "Filtro Rapido",
            desc: "Descarta productos no viables en segundos",
          },
          {
            icon: TrendingUp,
            title: "Analisis Profundo",
            desc: "Evalua finanzas, mercado, marketing y logistica",
          },
          {
            icon: Shield,
            title: "Indice de Riesgo",
            desc: "Conoce el nivel de riesgo antes de invertir",
          },
        ].map((feature, i) => {
          const Icon = feature.icon
          return (
            <div
              key={i}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Filter(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  )
}
