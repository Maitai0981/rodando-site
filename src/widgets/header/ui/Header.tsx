import { motion } from 'framer-motion'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { DarkModeToggle } from '@/features/dark-mode-toggle'
import { navigationLinks } from '@/shared/config/navigation'
import { useScrolled } from '@/shared/hooks/useScrolled'
import { cn } from '@/shared/lib/cn'
import { Button } from '@/shared/ui/Button'
import { Container } from '@/shared/ui/Container'
import { siteConfig } from '@/shared/config/site'

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isScrolled = useScrolled(32)

  return (
    <motion.header
      animate={{ y: 0, opacity: 1 }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b border-transparent transition-all duration-300',
        isScrolled ? 'border-slate-200/80 bg-white/95 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/88' : 'bg-transparent',
      )}
      initial={{ y: -40, opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        <a className="flex items-center gap-2" href="#home">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-white">
            R
          </span>
          <span className="text-sm font-semibold text-brand-900 dark:text-slate-50 md:text-base">{siteConfig.name}</span>
        </a>

        <nav aria-label="Navegacao principal" className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <a
              className="text-sm font-medium text-slate-600 hover:text-brand-900 dark:text-slate-300 dark:hover:text-slate-50"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <DarkModeToggle />
          <a href="https://shopee.com.br" target="_blank" rel="noopener noreferrer">
            <Button size="md" variant="primary" className="gap-2">
              <ShoppingCart size={16} />
              Comprar
            </Button>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <DarkModeToggle />
          <button
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            onClick={() => {
              setMobileMenuOpen((state) => !state)
            }}
            type="button"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </Container>

      {mobileMenuOpen ? (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <nav aria-label="Menu mobile" className="flex flex-col gap-3">
            {navigationLinks.map((link) => (
              <a
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                href={link.href}
                key={link.href}
                onClick={() => {
                  setMobileMenuOpen(false)
                }}
              >
                {link.label}
              </a>
            ))}
            <a href="https://shopee.com.br" target="_blank" rel="noopener noreferrer" onClick={() => {
              setMobileMenuOpen(false)
            }}>
              <Button className="mt-2 w-full gap-2" size="md" variant="primary">
                <ShoppingCart size={16} />
                Comprar na Shopee
              </Button>
            </a>
          </nav>
        </div>
      ) : null}
    </motion.header>
  )
}
