import { motion } from 'framer-motion'
import { Star, Check, Shield, Truck, RotateCcw, MessageCircle } from 'lucide-react'
import type { Product } from '@/entities/product/model/types'
import { Button } from '@/shared/ui/Button'
import { formatPrice } from '@/shared/lib/formatPrice'

interface ProductDetailProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export const ProductDetail = ({ product, onAddToCart }: ProductDetailProps) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
      {/* Header */}
      <div className="grid gap-8 p-8 md:grid-cols-2">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-700"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex flex-col justify-between"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              {product.category === 'camaras'
                ? 'Câmaras'
                : product.category === 'pecas'
                  ? 'Peças'
                  : 'Acessórios'}
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              {product.name}
            </h1>

            {product.badge && (
              <div className="mt-3 inline-block rounded-full bg-brand-100 px-4 py-1 text-sm font-semibold text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
                {product.badge}
              </div>
            )}

            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              {product.description}
            </p>

            {/* Rating */}
            {product.rating && (
              <div className="mt-4 flex items-center gap-3">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={
                        i < Math.floor(product.rating!)
                          ? 'fill-yellow-400 stroke-yellow-400'
                          : 'stroke-slate-300'
                      }
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {product.rating} ({product.reviews} avaliações)
                </span>
              </div>
            )}
          </div>

          <div className="mt-8">
            {/* Price */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Preço</p>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-slate-900 dark:text-white">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-lg line-through text-slate-400">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            {/* Stock */}
            <p className={`mt-4 font-semibold ${product.inStock ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {product.inStock ? '✓ Em estoque' : '✗ Fora de estoque'}
            </p>

            {/* Actions */}
            <div className="mt-6 flex gap-4">
              <Button
                size="lg"
                variant="primary"
                className="flex-1 gap-2"
                onClick={() => onAddToCart(product)}
                disabled={!product.inStock}
              >
                <MessageCircle size={18} />
                Comprar via WhatsApp
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Specs */}
      {product.specs && Object.keys(product.specs).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="border-t border-slate-200 p-8 dark:border-slate-700"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Especificações</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50">
                <span className="font-semibold text-slate-600 dark:text-slate-300 capitalize">
                  {key}:
                </span>
                <span className="text-slate-900 dark:text-white">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Compatibility */}
      {product.compatibility && product.compatibility.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="border-t border-slate-200 p-8 dark:border-slate-700"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Compatibilidade</h2>
          <div className="mt-4 space-y-2">
            {product.compatibility.map((compat, index) => (
              <div key={index} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Check size={20} className="text-green-600" />
                <span>{compat}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Trust Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="border-t border-slate-200 p-8 dark:border-slate-700"
      >
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <Shield className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" size={24} />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Garantia</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">{product.warranty}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck className="text-green-600 dark:text-green-400 flex-shrink-0 mt-1" size={24} />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Entrega rápida</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">2-5 dias úteis</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <RotateCcw className="text-purple-600 dark:text-purple-400 flex-shrink-0 mt-1" size={24} />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Devoluções</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">30 dias de garantia</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* SKU */}
      {product.sku && (
        <div className="border-t border-slate-200 px-8 py-4 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
          SKU: {product.sku}
        </div>
      )}
    </div>
  )
}
