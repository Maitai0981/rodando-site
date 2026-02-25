import { useEffect, useState } from 'react'
import { TestimonialsSlider } from '@/features/testimonials-slider'
import { Container } from '@/shared/ui/Container'
import { SectionHeading } from '@/shared/ui/SectionHeading'
import { SectionSkeleton } from '@/shared/ui/SectionSkeleton'

export const TestimonialsSection = () => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIsLoading(false)
    }, 650)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [])

  if (isLoading) {
    return <SectionSkeleton ariaLabel="Carregando depoimentos" cards={1} />
  }

  return (
    <section className="section-anchor py-20 md:py-24" id="depoimentos">
      <Container>
        <SectionHeading
          align="center"
          description="Marcas que precisavam de escala, controle e previsibilidade operacional transformaram resultados com a Rodando."
          eyebrow="Depoimentos"
          title="Resultados validados por nossos clientes"
        />
        <TestimonialsSlider />
      </Container>
    </section>
  )
}
