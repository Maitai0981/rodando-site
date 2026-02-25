import type { HTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'

type CardProps = HTMLAttributes<HTMLDivElement>

export const Card = ({ className, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur-sm',
        'dark:border-slate-800 dark:bg-slate-900/85',
        className,
      )}
      {...props}
    />
  )
}
