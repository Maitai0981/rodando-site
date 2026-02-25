import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
  action?: ReactNode
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
}: SectionHeadingProps) => {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`mb-10 max-w-2xl ${alignmentClass}`}>
      <span className="mb-3 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-800 dark:bg-slate-800 dark:text-slate-200">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-relaxed md:text-lg">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  )
}
