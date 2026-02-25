import { useState, useCallback } from 'react'
import type { Product } from '@/entities/product/model/types'

export const useProductComparator = (maxProducts: number = 4) => {
  const [comparedProducts, setComparedProducts] = useState<Product[]>([])

  const addProductToComparison = useCallback(
    (product: Product) => {
      if (comparedProducts.some(p => p.id === product.id)) {
        return
      }

      if (comparedProducts.length < maxProducts) {
        setComparedProducts(prev => [...prev, product])
      }
    },
    [comparedProducts, maxProducts]
  )

  const removeProductFromComparison = useCallback((productId: string) => {
    setComparedProducts(prev => prev.filter(p => p.id !== productId))
  }, [])

  const clearComparison = useCallback(() => {
    setComparedProducts([])
  }, [])

  const isProductInComparison = useCallback(
    (productId: string) => {
      return comparedProducts.some(p => p.id === productId)
    },
    [comparedProducts]
  )

  return {
    comparedProducts,
    addProductToComparison,
    removeProductFromComparison,
    clearComparison,
    isProductInComparison,
    canAddMore: comparedProducts.length < maxProducts,
  }
}
