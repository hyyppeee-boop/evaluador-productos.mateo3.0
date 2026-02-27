"use client"

import { useState } from "react"
import { BookOpen, X } from "lucide-react"

const terms = [
  {
    term: "Margen bruto",
    definition:
      "Es la diferencia entre el precio de venta y el costo del producto (incluyendo envio), expresada como porcentaje. Un margen bruto del 30% o mas es ideal para dropshipping.",
  },
  {
    term: "Punto de equilibrio",
    definition:
      "Es la cantidad minima de ventas que necesitas para cubrir tu inversion inicial (presupuesto de test). Si inviertes $200 y ganas $10 por venta, tu punto de equilibrio son 20 ventas.",
  },
  {
    term: "Indice de riesgo",
    definition:
      "Una metrica que combina las debilidades detectadas en las 4 areas de evaluacion (finanzas, mercado, marketing, logistica). Cuanto mas alto, mas arriesgado es invertir en el producto.",
  },
  {
    term: "Saturacion",
    definition:
      "Nivel de competencia de un producto en plataformas de anuncios. Un producto saturado tiene demasiados vendedores mostrando el mismo producto, lo que encarece los anuncios y reduce la rentabilidad.",
  },
  {
    term: "LTV (Lifetime Value)",
    definition:
      "Valor total que un cliente genera durante toda su relacion con tu tienda. Productos con alta recompra (consumibles, accesorios) tienen mejor LTV que productos de compra unica.",
  },
  {
    term: "Escalabilidad",
    definition:
      "Capacidad de un producto para crecer en volumen de ventas sin que los costos aumenten proporcionalmente. Un producto escalable tiene stock suficiente, multiples proveedores y no depende de un solo mercado.",
  },
  {
    term: "UGC (User Generated Content)",
    definition:
      "Contenido creado por usuarios o creadores que muestra el producto en uso real. Es mas autentico que la publicidad tradicional y genera mayor confianza y engagement en redes sociales.",
  },
  {
    term: "Wow Factor",
    definition:
      "La capacidad de un producto para generar una reaccion inmediata de sorpresa o interes. Productos con alto wow factor detienen el scroll en redes sociales y generan mas clics.",
  },
]

export function DictionaryModal() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 md:bottom-6 right-4 z-40 w-12 h-12 bg-chart-2 text-foreground rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer"
        aria-label="Abrir diccionario"
      >
        <BookOpen className="w-5 h-5" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg max-h-[80vh] flex flex-col animate-fade-in-up">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-chart-2" />
                <h3 className="text-xl font-bold text-foreground">Diccionario</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
            <div className="overflow-y-auto p-5 flex flex-col gap-4">
              {terms.map((t, i) => (
                <div
                  key={i}
                  className="bg-secondary/50 rounded-xl p-4 animate-fade-in-up"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <h4 className="font-semibold text-primary text-sm mb-1">{t.term}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t.definition}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
