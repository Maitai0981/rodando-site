import { Clock3, Mail, Phone } from 'lucide-react'
import { ContactForm } from '@/features/contact-form'
import { siteConfig } from '@/shared/config/site'
import { Container } from '@/shared/ui/Container'
import { SectionHeading } from '@/shared/ui/SectionHeading'

export const ContactSection = () => {
  return (
    <section className="section-anchor bg-white/70 py-20 dark:bg-slate-950/70 md:py-24" id="contato">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              description="Envie os detalhes da sua operacao e retornaremos com um plano sob medida para transporte, mobilidade ou logistica."
              eyebrow="Contato"
              title="Solicite um orcamento estrategico"
            />

            <div className="grid gap-4">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-900/80">
                <Phone className="text-accent-500" size={18} />
                <p className="text-sm md:text-base">{siteConfig.phone}</p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-900/80">
                <Mail className="text-accent-500" size={18} />
                <p className="text-sm md:text-base">{siteConfig.email}</p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-900/80">
                <Clock3 className="text-accent-500" size={18} />
                <p className="text-sm md:text-base">Segunda a sexta, das 8h as 18h</p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  )
}
