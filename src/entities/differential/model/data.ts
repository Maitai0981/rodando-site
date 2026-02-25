import { ShieldCheck, Zap, Truck } from 'lucide-react'
import type { Differential } from '@/entities/differential/model/types'

export const differentials: Differential[] = [
  {
    id: 'tecnologia',
    title: 'Tecnologia de Ponta',
    description:
      'Câmaras e peças fabricadas com os melhores materiais e processos industriais de segurança.',
    icon: Zap,
  },
  {
    id: 'qualidade',
    title: 'Qualidade Garantida',
    description:
      'Rigoroso controle de qualidade em todos os produtos para garantir segurança e durabilidade.',
    icon: ShieldCheck,
  },
  {
    id: 'logistica',
    title: 'Entrega Confiável',
    description:
      'Sistema de distribuição ágil e confiável para levar seus produtos com segurança.',
    icon: Truck,
  },
]
