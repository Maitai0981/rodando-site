import { motion } from 'framer-motion'
import { services } from '@/entities/service/model/data'
import { Card } from '@/shared/ui/Card'
import { Container } from '@/shared/ui/Container'
import { SectionHeading } from '@/shared/ui/SectionHeading'

export const ServicesSection = () => {
  return (
    <section className="section-anchor py-20 md:py-24" id="servicos">
      <Container>
        <SectionHeading
          description="Conhec\u00e7a nossas categorias de produtos desenvolvidos com tecnologia de ponta para motocicletas."
          eyebrow="Produtos"
          title="Ofertas e categorias especiais"
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                key={service.id}
                transition={{ duration: 0.38, delay: index * 0.06 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -6 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <Card className="h-full transition-shadow duration-300 hover:shadow-xl">
                  <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-800 dark:bg-slate-800 dark:text-slate-100">
                    <Icon size={22} />
                  </span>
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed md:text-base">{service.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
