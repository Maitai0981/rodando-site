import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Zap, Star } from 'lucide-react'
import type { Product } from '@/entities/product/model/types'
import { formatPrice, calculateDiscount } from '@/shared/lib/formatPrice'

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
  onToggleFavorite?: (productId: string) => void
  isFavorite?: boolean
  index?: number
}

export const ProductCard = ({
  product,
  onAddToCart,
  onToggleFavorite,
  isFavorite = false,
  index = 0,
}: ProductCardProps) => {
  const discount = calculateDiscount(product.originalPrice || product.price, product.price)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Badge */}
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        {product.badge && (
          <span className="inline-block rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="inline-block rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            -{discount}%
          </span>
        )}
      </div>

      {/* Favorite Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onToggleFavorite?.(product.id)}
        className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 transition-colors hover:bg-white dark:bg-slate-800/90 dark:hover:bg-slate-800"
      >
        <Heart
          size={18}
          className={isFavorite ? 'fill-red-500 stroke-red-500' : 'stroke-slate-400'}
        />
      </motion.button>

      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <span className="text-lg font-bold text-white">Fora de estoque</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          {product.category === 'camaras'
            ? 'Câmaras'
            : product.category === 'pecas'
              ? 'Peças'
              : 'Acessórios'}
        </span>

        {/* Name */}
        <h3 className="mt-2 line-clamp-2 text-lg font-bold text-slate-900 dark:text-white">
          {product.name}
        </h3>

        {/* Short Description */}
        {product.shortDescription && (
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {product.shortDescription}
          </p>
        )}

        {/* Rating */}
        {product.rating && (
          <div className="mt-2 flex items-center gap-1">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < Math.floor(product.rating!)
                      ? 'fill-yellow-400 stroke-yellow-400'
                      : 'stroke-slate-300'
                  }
                />
              ))}
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              ({product.reviews} avaliações)
            </span>
          </div>
        )}

        {/* Price */}
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-slate-900 dark:text-white">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm line-through text-slate-400">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Specs Preview */}
        {product.specs && Object.keys(product.specs).length > 0 && (
          <div className="mt-3 space-y-1 text-xs text-slate-600 dark:text-slate-400">
            {Object.entries(product.specs)
              .slice(0, 2)
              .map(([key, value]) => (
                <p key={key}>
                  <span className="font-semibold">{key}:</span> {value}
                </p>
              ))}
          </div>
        )}

        {/* Warranty */}
        {product.warranty && (
          <div className="mt-3 flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
            <Zap size={14} />
            <span>{product.warranty} de garantia</span>
          </div>
        )}

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: product.inStock ? 1.02 : 1 }}
          whileTap={{ scale: product.inStock ? 0.98 : 1 }}
          onClick={() => onAddToCart?.(product)}
          disabled={!product.inStock}
          className={`mt-4 w-full rounded-lg py-2.5 font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
            product.inStock
              ? 'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed dark:bg-slate-800'
          }`}
        >
          <ShoppingCart size={16} />
          {product.inStock ? 'Adicionar ao carrinho' : 'Indisponível'}
        </motion.button>
      </div>
    </motion.div>
  )
}
