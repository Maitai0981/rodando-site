import { Container } from '@/shared/ui/Container'

type SectionSkeletonProps = {
  cards?: number
  ariaLabel?: string
}

export const SectionSkeleton = ({ cards = 3, ariaLabel = 'Carregando secao' }: SectionSkeletonProps) => {
  return (
    <section aria-label={ariaLabel} className="section-anchor py-20">
      <Container>
        <div className="mb-8 h-7 w-64 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="mb-12 h-4 w-full max-w-xl animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: cards }).map((_, index) => (
            <div
              key={index}
              className="h-56 animate-pulse rounded-2xl border border-slate-200/90 bg-white/90 dark:border-slate-800 dark:bg-slate-900/80"
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
