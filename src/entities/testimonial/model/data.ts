import type { Testimonial } from '@/entities/testimonial/model/types'

export const testimonials: Testimonial[] = [
  {
    id: 'joão',
    name: 'João Silva',
    role: 'Motociclista',
    company: 'São Paulo, SP',
    quote:
      'A qualidade das peças e câmaras da Rodando impressionou. Minha moto nunca rodou tão bem e segura.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'maria',
    name: 'Maria Oliveira',
    role: 'Entregadora',
    company: 'Rio de Janeiro, RJ',
    quote:
      'Com os produtos Rodando, diminuí manutenções e aumentei a confiabilidade da minha moto. Recomendo!',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'carlos',
    name: 'Carlos Mendes',
    role: 'Mecânico',
    company: 'Belo Horizonte, MG',
    quote:
      'Minhas câmaras de ar agora vêm da Rodando. Os clientes notam a diferença. Qualidade incomparável!',
    avatarUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80',
  },
]
