import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useEffect, useState } from 'react'
import { testimonials } from '@/entities/testimonial/model/data'
import { Card } from '@/shared/ui/Card'

export const TestimonialsSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((previousIndex) => (previousIndex + 1) % testimonials.length)
    }, 5000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  const goToPrevious = () => {
    setActiveIndex((previousIndex) => (previousIndex - 1 + testimonials.length) % testimonials.length)
  }

  const goToNext = () => {
    setActiveIndex((previousIndex) => (previousIndex + 1) % testimonials.length)
  }

  const currentTestimonial = testimonials[activeIndex]

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.div
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          initial={{ opacity: 0, x: 24 }}
          key={currentTestimonial.id}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <Card className="mx-auto max-w-3xl p-8 md:p-10">
            <Quote className="mb-4 text-accent-500" size={28} />
            <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-200 md:text-xl">
              "{currentTestimonial.quote}"
            </p>
            <div className="mt-8 flex items-center gap-4">
              <img
                alt={`Foto de ${currentTestimonial.name}`}
                className="h-14 w-14 rounded-full object-cover ring-2 ring-accent-500/45"
                loading="lazy"
                src={currentTestimonial.avatarUrl}
              />
              <div>
                <p className="text-base font-semibold text-brand-900 dark:text-slate-50">{currentTestimonial.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {currentTestimonial.role} - {currentTestimonial.company}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex items-center justify-center gap-2">
        <button
          aria-label="Depoimento anterior"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-accent-500 hover:text-accent-500 dark:border-slate-700 dark:text-slate-300"
          onClick={goToPrevious}
          type="button"
        >
          <ChevronLeft size={17} />
        </button>

        {testimonials.map((testimonial, index) => (
          <button
            aria-label={`Ir para depoimento de ${testimonial.name}`}
            className={`h-2.5 rounded-full transition ${index === activeIndex ? 'w-7 bg-accent-500' : 'w-2.5 bg-slate-300 dark:bg-slate-700'}`}
            key={testimonial.id}
            onClick={() => {
              setActiveIndex(index)
            }}
            type="button"
          />
        ))}

        <button
          aria-label="Próximo depoimento"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-accent-500 hover:text-accent-500 dark:border-slate-700 dark:text-slate-300"
          onClick={goToNext}
          type="button"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  )
}
