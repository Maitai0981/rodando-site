import { lazy, Suspense } from 'react'
import { Footer } from '@/widgets/footer'
import { Header } from '@/widgets/header'
import { HeroSection } from '@/widgets/hero'
import { useSeo } from '@/shared/hooks/useSeo'
import { SectionSkeleton } from '@/shared/ui/SectionSkeleton'
import { siteConfig } from '@/shared/config/site'

const ServicesSection = lazy(() => import('@/widgets/services'))
const StatsSection = lazy(() => import('@/widgets/stats'))
const CamarasSection = lazy(() => import('@/widgets/camaras'))
const ProductsSection = lazy(() => import('@/widgets/products'))
const DifferentialsSection = lazy(() => import('@/widgets/differentials'))
const TestimonialsSection = lazy(() => import('@/widgets/testimonials'))
const ContactSection = lazy(() => import('@/widgets/contact'))

export const HomePage = () => {
  useSeo({
    title: `${siteConfig.name} | Peças e Acessórios para Motocicletas`,
    description: siteConfig.description,
  })

  return (
    <div className="min-h-screen bg-transparent">
      <Header />
      <main>
        <HeroSection />
        <Suspense fallback={<SectionSkeleton ariaLabel="Carregando estatísticas" cards={4} />}>
          <StatsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton ariaLabel="Carregando servicos" cards={3} />}>
          <ServicesSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton ariaLabel="Carregando camaras" cards={3} />}>
          <CamarasSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton ariaLabel="Carregando produtos" cards={3} />}>
          <ProductsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton ariaLabel="Carregando diferenciais" cards={3} />}>
          <DifferentialsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton ariaLabel="Carregando depoimentos" cards={1} />}>
          <TestimonialsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton ariaLabel="Carregando contato" cards={2} />}>
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
