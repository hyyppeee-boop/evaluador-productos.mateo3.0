"use client"

import { useState, useEffect, useCallback } from "react"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FiltroRapido } from "@/components/filtro-rapido"
import { AnalisisProfesional } from "@/components/analisis-profesional"
import { CompararProductos } from "@/components/comparar-productos"
import { DictionaryModal } from "@/components/dictionary-modal"
import { getSavedProducts } from "@/lib/store"
import type {
  FilterAnswers,
  FinanceInputs,
  MarketScores,
  MarketingScores,
  LogisticsScores,
  SavedProduct,
} from "@/lib/types"

const defaultFinance: FinanceInputs = {
  costProduct: 0,
  salePrice: 0,
  shippingMin: 0,
  shippingMax: 0,
  testBudget: 0,
}

const defaultMarket: MarketScores = {
  trend: 3,
  competition: 3,
  audience: 3,
  differentiation: 3,
}

const defaultMarketing: MarketingScores = {
  wowFactor: 3,
  angles: 3,
  ugc: 3,
  branding: 3,
  repurchase: 3,
}

const defaultLogistics: LogisticsScores = {
  supplierReliability: 3,
  shippingTime: 3,
  returnRisk: 3,
  operationalComplexity: 3,
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("inicio")
  const [filterAnswers, setFilterAnswers] = useState<FilterAnswers>({})
  const [financeInputs, setFinanceInputs] = useState<FinanceInputs>(defaultFinance)
  const [marketScores, setMarketScores] = useState<MarketScores>(defaultMarket)
  const [marketingScores, setMarketingScores] = useState<MarketingScores>(defaultMarketing)
  const [logisticsScores, setLogisticsScores] = useState<LogisticsScores>(defaultLogistics)
  const [savedProducts, setSavedProducts] = useState<SavedProduct[]>([])

  const refreshProducts = useCallback(() => {
    setSavedProducts(getSavedProducts())
  }, [])

  useEffect(() => {
    refreshProducts()
  }, [refreshProducts])

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleLoadProduct = (product: SavedProduct) => {
    setFilterAnswers(product.filterAnswers)
    setFinanceInputs(product.financeInputs)
    setMarketScores(product.marketScores)
    setMarketingScores(product.marketingScores)
    setLogisticsScores(product.logisticsScores)
    setActiveTab("analisis")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main className="min-h-screen pb-20 md:pb-0">
      <Navigation activeTab={activeTab} onTabChange={handleTabChange} />

      <div className="transition-opacity duration-500">
        {activeTab === "inicio" && (
          <HeroSection onStart={() => handleTabChange("filtro")} />
        )}

        {activeTab === "filtro" && (
          <FiltroRapido
            answers={filterAnswers}
            onAnswersChange={setFilterAnswers}
            onGoToAnalysis={() => handleTabChange("analisis")}
          />
        )}

        {activeTab === "analisis" && (
          <AnalisisProfesional
            filterAnswers={filterAnswers}
            financeInputs={financeInputs}
            onFinanceChange={setFinanceInputs}
            marketScores={marketScores}
            onMarketChange={setMarketScores}
            marketingScores={marketingScores}
            onMarketingChange={setMarketingScores}
            logisticsScores={logisticsScores}
            onLogisticsChange={setLogisticsScores}
            onProductSaved={refreshProducts}
          />
        )}

        {activeTab === "comparar" && (
          <CompararProductos
            products={savedProducts}
            onLoadProduct={handleLoadProduct}
            onRefresh={refreshProducts}
          />
        )}
      </div>

      <DictionaryModal />
    </main>
  )
}
