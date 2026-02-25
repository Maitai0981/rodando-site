import { Zap, Wrench, Shield } from 'lucide-react'
import type { Service } from '@/entities/service/model/types'

export const services: Service[] = [
  {
    id: 'pecas-originais',
    title: 'Peças Originais e Acessórios',
    description:
      'Amplo catálogo de peças e acessórios de alta qualidade para manter sua moto em perfeito estado.',
    icon: Wrench,
  },
  {
    id: 'camaras-ar',
    title: 'Câmaras de Ar Premium',
    description:
      'Câmaras de ar fabricadas com tecnologia de ponta para proporcionar segurança e máximo desempenho.',
    icon: Zap,
  },
  {
    id: 'qualidade-garantida',
    title: 'Qualidade e Garantia',
    description:
      'Todos os produtos passam por rigoroso controle de qualidade para sua tranquilidade e confiança.',
    icon: Shield,
  },
]
