import type { SavedProduct } from "./types"

const STORAGE_KEY = "dropshipping-evaluator-products"

export function getSavedProducts(): SavedProduct[] {
  if (typeof window === "undefined") return []
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveProduct(product: SavedProduct): void {
  const products = getSavedProducts()
  const existing = products.findIndex((p) => p.id === product.id)
  if (existing >= 0) {
    products[existing] = product
  } else {
    products.push(product)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

export function deleteProduct(id: string): void {
  const products = getSavedProducts().filter((p) => p.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

export function loadProduct(id: string): SavedProduct | null {
  return getSavedProducts().find((p) => p.id === id) || null
}
