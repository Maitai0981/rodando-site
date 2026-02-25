import { Facebook, Instagram, MessageCircle, ShoppingCart } from 'lucide-react'
import { navigationLinks } from '@/shared/config/navigation'
import { Container } from '@/shared/ui/Container'
import { siteConfig } from '@/shared/config/site'

const currentYear = new Date().getFullYear()

export const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-100 py-10 dark:border-slate-800 dark:bg-slate-950">
      <Container>
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-semibold text-brand-900 dark:text-slate-50">{siteConfig.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              Qualidade, confiança e credibilidade em peças, acessórios e câmaras de ar para motocicletas. Seu parceiro de confiança nas duas rodas.
            </p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Links rapidos
            </p>
            <ul className="space-y-2">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    className="text-sm text-slate-600 hover:text-brand-900 dark:text-slate-300 dark:hover:text-slate-50"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  className="text-sm text-slate-600 hover:text-brand-900 dark:text-slate-300 dark:hover:text-slate-50"
                  href="https://shopee.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shop na Shopee
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              Contato & Redes
            </p>
            <div className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                📱 {siteConfig.phone}
              </p>
              <div className="flex items-center gap-3">
                <a
                  aria-label="WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-green-500 hover:text-green-500 dark:border-slate-700 dark:text-slate-300"
                  href={`https://wa.me/5511940002026`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} />
                </a>
                <a
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-pink-500 hover:text-pink-500 dark:border-slate-700 dark:text-slate-300"
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram size={18} />
                </a>
                <a
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-blue-500 hover:text-blue-500 dark:border-slate-700 dark:text-slate-300"
                  href={siteConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook size={18} />
                </a>
                <a
                  aria-label="Shopee"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:border-red-500 hover:text-red-500 dark:border-slate-700 dark:text-slate-300"
                  href="https://shopee.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ShoppingCart size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © {currentYear} {siteConfig.name}. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  )
}

