import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Search, SortAsc } from 'lucide-react'
import { products } from '@/entities/product/model/data'
import { ProductCard } from '@/shared/ui/ProductCard'
import { Button } from '@/shared/ui/Button'
import { Container } from '@/shared/ui/Container'
import { SectionHeading } from '@/shared/ui/SectionHeading'
import { useProductFilter } from '@/shared/hooks/useProductFilter'
import { useState } from 'react'

const categories = [
  { id: 'all', label: 'Todos os produtos' },
  { id: 'camaras', label: 'Câmaras de Ar' },
  { id: 'pecas', label: 'Peças' },
  { id: 'acessorios', label: 'Acessórios' },
]

const sortOptions = [
  { value: 'newest', label: 'Mais recentes' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'rating', label: 'Mais avaliados' },
] as const

export const ProductsSection = () => {
  const {
    filteredProducts,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
  } = useProductFilter({ products, initialCategory: 'all' })

  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const handleToggleFavorite = (productId: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId)
    } else {
      newFavorites.add(productId)
    }
    setFavorites(newFavorites)
  }

  const handleAddToCart = (product: typeof products[0]) => {
    const message = `Olá! Gostaria de comprar: ${product.name}`
    const whatsappUrl = `https://wa.me/5511940002026?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section className="section-anchor py-20 md:py-24" id="produtos">
      <Container>
        <SectionHeading
          description="Navegue por nossas categorias e encontre exatamente o que você precisa para sua moto"
          eyebrow="Catálogo"
          title="Explore nossos produtos"
        />

        {/* Filtros e Busca */}
        <div className="mb-10 space-y-6">
          {/* Busca */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-12 pr-4 text-slate-900 placeholder-slate-400 transition-all duration-300 focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
            />
          </div>

          {/* Categorias */}
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`rounded-full px-6 py-2 font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-brand-600 text-white shadow-lg'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {category.label}
              </motion.button>
            ))}
          </div>

          {/* Ordenação */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="sr-only">Ordenar por</label>
            <SortAsc size={18} className="text-slate-600 dark:text-slate-400" />
            <select
              id="sort-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value as 'newest' | 'price-asc' | 'price-desc' | 'rating')}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-slate-900 transition-all duration-300 focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Resultados */}
        <div className="mb-6 text-sm text-slate-600 dark:text-slate-400">
          {filteredProducts.length === 0 ? (
            <p className="text-center py-12">Nenhum produto encontrado com os filtros selecionados.</p>
          ) : (
            <p>{filteredProducts.length} produto(s) encontrado(s)</p>
          )}
        </div>

        {/* Grid de Produtos */}
        <AnimatePresence mode="wait">
          {filteredProducts.length > 0 ? (
            <motion.div
              key={`${activeCategory}-${searchQuery}-${sortBy}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onAddToCart={handleAddToCart}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={favorites.has(product.id)}
                />
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* CTA Geral */}
        {filteredProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 flex justify-center"
          >
            <a href="https://shopee.com.br" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="primary" className="gap-2">
                Ver mais produtos na Shopee
                <ShoppingCart size={18} />
              </Button>
            </a>
          </motion.div>
        )}
      </Container>
    </section>
  )
}
