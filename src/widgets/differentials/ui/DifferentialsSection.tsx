import { motion } from 'framer-motion'
import { differentials } from '@/entities/differential/model/data'
import { Card } from '@/shared/ui/Card'
import { Container } from '@/shared/ui/Container'
import { SectionHeading } from '@/shared/ui/SectionHeading'

export const DifferentialsSection = () => {
  return (
    <section className="section-anchor bg-white/70 py-20 dark:bg-slate-950/70 md:py-24" id="diferenciais">
      <Container>
        <SectionHeading
          align="center"
          description="Nossa operacao combina tecnologia proprietaria, governanca de seguranca e processos enxutos para acelerar entregas."
          eyebrow="Diferenciais"
          title="Tecnologia, seguranca e agilidade em cada etapa"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {differentials.map((differential, index) => {
            const Icon = differential.icon

            return (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                key={differential.id}
                transition={{ duration: 0.36, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.2 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <Card className="h-full text-center">
                  <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-600 dark:bg-accent-500/20 dark:text-accent-500">
                    <Icon size={21} />
                  </span>
                  <h3 className="text-xl font-semibold">{differential.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed md:text-base">{differential.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
