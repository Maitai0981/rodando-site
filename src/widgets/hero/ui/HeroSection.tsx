import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { siteConfig } from '@/shared/config/site'
import { Button } from '@/shared/ui/Button'
import { Container } from '@/shared/ui/Container'

export const HeroSection = () => {
  return (
    <section className="hero-bg section-anchor relative flex min-h-screen items-center overflow-hidden pt-24" id="home">
      <Container className="relative z-10 py-24">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
          initial={{ opacity: 0, y: 22 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
            Especialista em motocicletas 🏍️
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-white md:text-6xl">{siteConfig.headline}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-100 md:text-xl">{siteConfig.description}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="https://shopee.com.br" target="_blank" rel="noopener noreferrer">
              <Button className="gap-2" size="lg" variant="primary">
                Comprar agora
                <ArrowRight size={18} />
              </Button>
            </a>
            <a href="#servicos">
              <Button size="lg" variant="secondary">
                Nossos produtos
              </Button>
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
