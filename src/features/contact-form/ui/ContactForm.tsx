import { LoaderCircle, Send } from 'lucide-react'
import { Button } from '@/shared/ui/Button'
import { useContactForm } from '@/features/contact-form/model/useContactForm'

export const ContactForm = () => {
  const { register, errors, feedback, status, submitHandler } = useContactForm()
  const isSubmitting = status === 'loading'

  return (
    <form
      aria-label="Formulario de contato"
      className="rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/90 md:p-8"
      onSubmit={submitHandler}
    >
      <div className="grid gap-5">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="name">
            Nome
          </label>
          <input
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            className="w-full rounded-xl border-slate-300 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:border-accent-500 focus:ring-accent-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            id="name"
            placeholder="Seu nome completo"
            {...register('name', {
              required: 'Informe seu nome.',
              minLength: {
                value: 3,
                message: 'Use ao menos 3 caracteres.',
              },
            })}
          />
          {errors.name ? <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name.message}</p> : null}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="email">
            E-mail
          </label>
          <input
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            className="w-full rounded-xl border-slate-300 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:border-accent-500 focus:ring-accent-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            id="email"
            placeholder="voce@empresa.com.br"
            type="email"
            {...register('email', {
              required: 'Informe seu e-mail.',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Use um e-mail valido.',
              },
            })}
          />
          {errors.email ? (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="message">
            Mensagem
          </label>
          <textarea
            aria-invalid={Boolean(errors.message)}
            className="min-h-[130px] w-full rounded-xl border-slate-300 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-400 focus:border-accent-500 focus:ring-accent-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            id="message"
            placeholder="Conte sobre sua demanda logistica..."
            {...register('message', {
              required: 'Escreva uma mensagem.',
              minLength: {
                value: 20,
                message: 'Escreva ao menos 20 caracteres.',
              },
            })}
          />
          {errors.message ? (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message.message}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <Button className="w-full justify-center gap-2" disabled={isSubmitting} size="lg" type="submit" variant="primary">
          {isSubmitting ? <LoaderCircle className="animate-spin" size={18} /> : <Send size={18} />}
          {isSubmitting ? 'Enviando...' : 'Enviar mensagem'}
        </Button>

        {feedback ? (
          <p
            className={`text-sm ${status === 'success' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}
            role="status"
          >
            {feedback}
          </p>
        ) : null}
      </div>
    </form>
  )
}
