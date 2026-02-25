import { motion } from 'framer-motion'
import { CheckCircle, Shield, Zap, TrendingUp } from 'lucide-react'
import { products } from '@/entities/product/model/data'
import { ProductCard } from '@/shared/ui/ProductCard'
import { Button } from '@/shared/ui/Button'
import { Container } from '@/shared/ui/Container'
import { SectionHeading } from '@/shared/ui/SectionHeading'
import { useState } from 'react'

const camerasFeatures = [
  {
    icon: Shield,
    title: 'Máxima Durabilidade',
    description: 'Desenvolvidas com tecnologia de ponta para garantir segurança',
  },
  {
    icon: Zap,
    title: 'Performance Superior',
    description: 'Desempenho otimizado para suas aventuras sobre duas rodas',
  },
  {
    icon: TrendingUp,
    title: 'Qualidade Garantida',
    description: '100% testadas antes de sair da fábrica',
  },
  {
    icon: CheckCircle,
    title: 'Compatibilidade',
    description: 'Compatíveis com todos os modelos de motos populares',
  },
]

export const CamarasSection = () => {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const camaras = products.filter(p => p.category === 'camaras')

  const handleToggleFavorite = (productId: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId)
    } else {
      newFavorites.add(productId)
    }
    setFavorites(newFavorites)
  }

  const handleAddToCart = (product: (typeof products)[0]) => {
    const message = `Olá! Gostaria de comprar: ${product.name}`
    const whatsappUrl = `https://wa.me/5511940002026?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section className="section-anchor py-20 md:py-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
      <Container>
        <SectionHeading
          description="Nossa especialidade: câmaras de ar com tecnologia de ponta para máxima segurança e desempenho"
          eyebrow="Especialidade"
          title="Câmaras de Ar Premium"
        />

        {/* Features Grid */}
        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {camerasFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-brand-300 dark:border-slate-700 dark:bg-slate-800"
              >
                <Icon className="mb-4 text-brand-600" size={28} />
                <h3 className="font-bold text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Comparativa Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="mb-16 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800"
        >
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">
                  Modelo
                </th>
                <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">
                  Tamanho
                </th>
                <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">
                  Compatibilidade
                </th>
                <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">
                  Garantia
                </th>
                <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">
                  Rating
                </th>
              </tr>
            </thead>
            <tbody>
              {camaras.map((camara, index) => (
                <tr
                  key={camara.id}
                  className={`border-b border-slate-200 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700 ${
                    index % 2 === 0 ? 'bg-white dark:bg-slate-800' : 'bg-slate-50/50 dark:bg-slate-800/50'
                  }`}
                >
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                    {camara.name}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    {camara.specs?.tamanho}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    {camara.compatibility?.slice(0, 1).join(', ')}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900 dark:text-green-200">
                      {camara.warranty}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-yellow-600 dark:text-yellow-400">
                      ⭐ {camara.rating}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Products Grid */}
        <div className="mb-12">
          <h3 className="mb-8 text-2xl font-bold text-slate-900 dark:text-white">
            Todos os modelos disponíveis
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {camaras.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
                isFavorite={favorites.has(product.id)}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-6 rounded-xl bg-gradient-to-r from-brand-600 to-blue-600 p-12 text-center text-white"
        >
          <h3 className="text-3xl font-bold">Pronto para começar?</h3>
          <p className="max-w-2xl text-lg opacity-90">
            Encontre a câmara de ar perfeita para sua moto e experimente a qualidade e confiança
            Rodando
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" className="gap-2">
              Falar com especialista
            </Button>
            <a href="#produtos">
              <Button size="lg" variant="primary" className="bg-white text-brand-600 hover:bg-slate-100">
                Ver todos os produtos
              </Button>
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
