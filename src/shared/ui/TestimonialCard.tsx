import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import type { Testimonial } from '@/entities/product/model/types'

interface TestimonialCardProps {
  testimonial: Testimonial
  index: number
}

export const TestimonialCard = ({ testimonial, index }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="rounded-xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-slate-700 dark:bg-slate-800"
    >
      {/* Rating */}
      <div className="mb-4 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={18}
            className={
              i < testimonial.rating
                ? 'fill-yellow-400 stroke-yellow-400'
                : 'stroke-slate-300'
            }
          />
        ))}
      </div>

      {/* Content */}
      <p className="mb-6 text-lg text-slate-700 dark:text-slate-300 italic">
        "{testimonial.content}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        {testimonial.image && (
          <img
            src={testimonial.image}
            alt={testimonial.author}
            className="h-12 w-12 rounded-full object-cover"
          />
        )}
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">
            {testimonial.author}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  )
}
