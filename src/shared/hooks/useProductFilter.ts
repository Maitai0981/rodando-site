import { useState, useMemo } from 'react'
import type { Product } from '@/entities/product/model/types'

interface UseProductFilterOptions {
  products: Product[]
  initialCategory?: string
}

export const useProductFilter = ({
  products,
  initialCategory = 'all',
}: UseProductFilterOptions) => {
  const [activeCategory, setActiveCategory] = useState(initialCategory)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'rating' | 'newest'>('newest')
  const [priceRange, setPriceRange] = useState([0, 500])

  const filteredProducts = useMemo(() => {
    let result = products

    // Filter by category
    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.shortDescription?.toLowerCase().includes(query),
      )
    }

    // Filter by price range
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result = [...result].sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
      case 'newest':
      default:
        break
    }

    return result
  }, [products, activeCategory, searchQuery, sortBy, priceRange])

  return {
    filteredProducts,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    priceRange,
    setPriceRange,
  }
}
