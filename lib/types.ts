export interface FilterAnswers {
  [key: number]: "si" | "dudoso" | "no" | null
}

export interface FinanceInputs {
  costProduct: number
  salePrice: number
  shippingMin: number
  shippingMax: number
  testBudget: number
}

export interface MarketScores {
  trend: number
  competition: number
  audience: number
  differentiation: number
}

export interface MarketingScores {
  wowFactor: number
  angles: number
  ugc: number
  branding: number
  repurchase: number
}

export interface LogisticsScores {
  supplierReliability: number
  shippingTime: number
  returnRisk: number
  operationalComplexity: number
}

export interface ProductResult {
  financeScore: number
  marketScore: number
  marketingScore: number
  logisticsScore: number
  overallScore: number
  riskIndex: number
  margins: {
    optimistic: number
    realistic: number
    pessimistic: number
  }
  breakEven: number
  recommendation: string
  advice: string
}

export interface SavedProduct {
  id: string
  name: string
  date: string
  filterAnswers: FilterAnswers
  financeInputs: FinanceInputs
  marketScores: MarketScores
  marketingScores: MarketingScores
  logisticsScores: LogisticsScores
  result: ProductResult
}
