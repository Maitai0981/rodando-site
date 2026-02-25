import { AnimatePresence } from 'framer-motion'
import { X, Check, X as XIcon } from 'lucide-react'
import type { Product } from '@/entities/product/model/types'
import { formatPrice } from '@/shared/lib/formatPrice'

interface ProductComparatorProps {
  products: Product[]
  onRemoveProduct: (productId: string) => void
}

export const ProductComparator = ({ products, onRemoveProduct }: ProductComparatorProps) => {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-600">
        <p className="text-slate-600 dark:text-slate-400">
          Adicione produtos para compará-los
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
      <table className="w-full">
        <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900">
          <tr>
            <th className="sticky left-0 bg-slate-50 px-6 py-4 text-left font-semibold text-slate-900 dark:bg-slate-900 dark:text-white z-10">
              Atributo
            </th>
            <AnimatePresence>
              {products.map(product => (
                <th
                  key={product.id}
                  className="sticky top-0 px-6 py-4 text-center font-semibold text-slate-900 dark:text-white"
                >
                  <div className="relative">
                    <button
                      onClick={() => onRemoveProduct(product.id)}
                      className="absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity hover:opacity-100"
                      aria-label="Remover produto"
                    >
                      <X size={14} />
                    </button>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="mb-2 h-16 w-16 rounded object-cover mx-auto"
                    />
                    <p className="text-sm break-words">{product.name}</p>
                  </div>
                </th>
              ))}
            </AnimatePresence>
          </tr>
        </thead>
        <tbody>
          {/* Preço */}
          <tr className="border-b border-slate-200 dark:border-slate-700">
            <td className="sticky left-0 bg-white px-6 py-4 font-semibold text-slate-900 dark:bg-slate-800 dark:text-white z-10">
              Preço
            </td>
            {products.map(product => (
              <td
                key={`price-${product.id}`}
                className="px-6 py-4 text-center font-bold text-brand-600 dark:text-brand-400"
              >
                {formatPrice(product.price)}
              </td>
            ))}
          </tr>

          {/* Rating */}
          <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900">
            <td className="sticky left-0 bg-slate-50 px-6 py-4 font-semibold text-slate-900 dark:bg-slate-900 dark:text-white z-10">
              Avaliação
            </td>
            {products.map(product => (
              <td key={`rating-${product.id}`} className="px-6 py-4 text-center">
                {product.rating ? (
                  <div className="flex items-center justify-center gap-1">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {product.rating}
                    </span>
                    <span>⭐</span>
                    {product.reviews && (
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        ({product.reviews})
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="text-slate-400">-</span>
                )}
              </td>
            ))}
          </tr>

          {/* Warranty */}
          <tr className="border-b border-slate-200 dark:border-slate-700">
            <td className="sticky left-0 bg-white px-6 py-4 font-semibold text-slate-900 dark:bg-slate-800 dark:text-white z-10">
              Garantia
            </td>
            {products.map(product => (
              <td key={`warranty-${product.id}`} className="px-6 py-4 text-center">
                <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-300">
                  {product.warranty || '-'}
                </span>
              </td>
            ))}
          </tr>

          {/* Specs */}
          {products.some(p => p.specs && Object.keys(p.specs).length > 0) && (
            <>
              {/* Get all unique spec keys */}
              {Array.from(
                new Set(
                  products.flatMap(p => Object.keys(p.specs || {}))
                )
              ).map((specKey, idx) => (
                <tr
                  key={specKey}
                  className={`border-b border-slate-200 dark:border-slate-700 ${
                    idx % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50 dark:bg-slate-900'
                  }`}
                >
                  <td className="sticky left-0 px-6 py-4 font-semibold text-slate-900 dark:text-white z-10 capitalize">
                    {specKey}
                  </td>
                  {products.map(product => (
                    <td key={`spec-${product.id}-${specKey}`} className="px-6 py-4 text-center">
                      {product.specs?.[specKey] ? (
                        <span className="text-slate-900 dark:text-white">
                          {product.specs[specKey]}
                        </span>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </>
          )}

          {/* In Stock */}
          <tr className="border-b border-slate-200 dark:border-slate-700">
            <td className="sticky left-0 bg-white px-6 py-4 font-semibold text-slate-900 dark:bg-slate-800 dark:text-white z-10">
              Disponibilidade
            </td>
            {products.map(product => (
              <td key={`stock-${product.id}`} className="px-6 py-4 text-center">
                {product.inStock ? (
                  <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400">
                    <Check size={20} />
                    <span>Em estoque</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2 text-red-600 dark:text-red-400">
                    <XIcon size={20} />
                    <span>Indisponível</span>
                  </div>
                )}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}
