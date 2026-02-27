import type {
  FinanceInputs,
  MarketScores,
  MarketingScores,
  LogisticsScores,
  ProductResult,
} from "./types"

export function calculateFinanceScore(inputs: FinanceInputs): {
  score: number
  margins: { optimistic: number; realistic: number; pessimistic: number }
  breakEven: number
} {
  const { costProduct, salePrice, shippingMin, shippingMax, testBudget } = inputs

  if (salePrice <= 0) {
    return { score: 0, margins: { optimistic: 0, realistic: 0, pessimistic: 0 }, breakEven: 0 }
  }

  const marginOptimistic = ((salePrice - costProduct - shippingMin) / salePrice) * 100
  const avgShipping = (shippingMin + shippingMax) / 2
  const marginRealistic = ((salePrice - costProduct - avgShipping) / salePrice) * 100
  const marginPessimistic = ((salePrice - costProduct - shippingMax) / salePrice) * 100

  const profitPerSale = salePrice - costProduct - avgShipping
  const breakEven = profitPerSale > 0 ? Math.ceil(testBudget / profitPerSale) : 999

  // Score based on realistic margin
  let score = 0
  if (marginRealistic >= 60) score = 100
  else if (marginRealistic >= 50) score = 90
  else if (marginRealistic >= 40) score = 75
  else if (marginRealistic >= 30) score = 60
  else if (marginRealistic >= 20) score = 40
  else if (marginRealistic >= 10) score = 20
  else score = 5

  // Adjust by break-even difficulty
  if (breakEven <= 5) score = Math.min(100, score + 10)
  else if (breakEven <= 10) score = Math.min(100, score + 5)
  else if (breakEven > 30) score = Math.max(0, score - 15)
  else if (breakEven > 20) score = Math.max(0, score - 10)

  return {
    score: Math.round(Math.max(0, Math.min(100, score))),
    margins: {
      optimistic: Math.round(marginOptimistic * 10) / 10,
      realistic: Math.round(marginRealistic * 10) / 10,
      pessimistic: Math.round(marginPessimistic * 10) / 10,
    },
    breakEven,
  }
}

export function calculateMarketScore(scores: MarketScores): number {
  const { trend, competition, audience, differentiation } = scores
  // Competition is inverse (lower is better for us)
  const competitionInverse = 6 - competition
  const avg = (trend + competitionInverse + audience + differentiation) / 4
  return Math.round((avg / 5) * 100)
}

export function calculateMarketingScore(scores: MarketingScores): number {
  const { wowFactor, angles, ugc, branding, repurchase } = scores
  const avg = (wowFactor + angles + ugc + branding + repurchase) / 5
  return Math.round((avg / 5) * 100)
}

export function calculateLogisticsScore(scores: LogisticsScores): number {
  const { supplierReliability, shippingTime, returnRisk, operationalComplexity } = scores
  // returnRisk and operationalComplexity are inverse
  const returnInverse = 6 - returnRisk
  const complexityInverse = 6 - operationalComplexity
  const avg = (supplierReliability + shippingTime + returnInverse + complexityInverse) / 4
  return Math.round((avg / 5) * 100)
}

export function calculateOverallResult(
  financeInputs: FinanceInputs,
  marketScores: MarketScores,
  marketingScores: MarketingScores,
  logisticsScores: LogisticsScores
): ProductResult {
  const finance = calculateFinanceScore(financeInputs)
  const market = calculateMarketScore(marketScores)
  const marketing = calculateMarketingScore(marketingScores)
  const logistics = calculateLogisticsScore(logisticsScores)

  // Weighted overall
  const overall = Math.round(
    finance.score * 0.35 + market * 0.25 + marketing * 0.25 + logistics * 0.15
  )

  // Risk index (0-100, higher = more risk)
  const riskFactors = [
    finance.score < 40 ? 30 : finance.score < 60 ? 15 : 0,
    market < 40 ? 25 : market < 60 ? 12 : 0,
    marketing < 40 ? 20 : marketing < 60 ? 10 : 0,
    logistics < 40 ? 25 : logistics < 60 ? 12 : 0,
  ]
  const riskIndex = Math.min(100, riskFactors.reduce((a, b) => a + b, 0))

  // Recommendation
  let recommendation = ""
  if (overall >= 75 && riskIndex < 30) {
    recommendation = "Alta probabilidad de validacion rentable"
  } else if (overall >= 60 && riskIndex < 50) {
    recommendation = "Potencial moderado-alto. Viable con buena ejecucion"
  } else if (overall >= 45) {
    recommendation = "Potencial moderado con riesgo financiero"
  } else {
    recommendation = "Producto de alto riesgo. No recomendado sin cambios"
  }

  // Advice based on weakest block
  const scores = {
    Finanzas: finance.score,
    Mercado: market,
    Marketing: marketing,
    Logistica: logistics,
  }
  const weakest = Object.entries(scores).reduce((a, b) => (a[1] < b[1] ? a : b))
  
  let advice = ""
  switch (weakest[0]) {
    case "Finanzas":
      advice = "Consejo: Negocia mejores precios con el proveedor o busca uno con envio mas economico. Considera aumentar el precio de venta si el valor percibido lo permite."
      break
    case "Mercado":
      advice = "Consejo: Investiga mas tu audiencia objetivo. Busca angulos de diferenciacion unicos y valida la demanda con herramientas como Google Trends o TikTok Creative Center."
      break
    case "Marketing":
      advice = "Consejo: Crea contenido UGC antes de lanzar. Busca al menos 3 angulos creativos diferentes y asegurate de que el producto tenga un efecto 'wow' en video."
      break
    case "Logistica":
      advice = "Consejo: Busca un proveedor con mejor tiempo de envio y politica de devolucion. Considera usar un agente de dropshipping para mejorar la confiabilidad."
      break
  }

  return {
    financeScore: finance.score,
    marketScore: market,
    marketingScore: marketing,
    logisticsScore: logistics,
    overallScore: overall,
    riskIndex,
    margins: finance.margins,
    breakEven: finance.breakEven,
    recommendation,
    advice,
  }
}
