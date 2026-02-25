import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/shared/hooks/useTheme'

export const DarkModeToggle = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-brand-900 transition hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
      onClick={toggleTheme}
      type="button"
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
