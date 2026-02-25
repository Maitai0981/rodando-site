import { motion } from 'framer-motion'
import { Users, Package, Award, Zap } from 'lucide-react'
import { Container } from '@/shared/ui/Container'
import { companyInfo } from '@/shared/config/site'

const stats = [
  {
    icon: Award,
    label: 'Anos de Experiência',
    value: companyInfo.yearsOfExperience,
  },
  {
    icon: Users,
    label: 'Clientes Satisfeitos',
    value: companyInfo.totalCustomers.toLocaleString('pt-BR'),
  },
  {
    icon: Package,
    label: 'Produtos Disponíveis',
    value: companyInfo.productsAvailable,
  },
  {
    icon: Zap,
    label: 'Garantia em Meses',
    value: companyInfo.warrantyMonths,
  },
]

export const StatsSection = () => {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-brand-600 to-blue-600">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center text-white"
              >
                <Icon className="mx-auto mb-4 h-12 w-12 opacity-80" />
                <p className="text-4xl font-bold">{stat.value}</p>
                <p className="mt-2 text-white/80">{stat.label}</p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
