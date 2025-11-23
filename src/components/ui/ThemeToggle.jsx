import { useEffect, useState } from 'react'
import { useTheme } from './theme-provider'
import { Sun, Moon } from 'lucide-react'

const ThemeToggle = ({ className = '' }) => {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [isToggling, setIsToggling] = useState(false)

  // Evita problemas de hidratação
  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    setIsToggling(true)

    const switchTheme = () => {
      if (theme === 'light') {
        setTheme('dark')
      } else {
        setTheme('light')
      }
    }

    // Reset do estado de toggle após um pequeno delay
    setTimeout(() => setIsToggling(false), 100)

    // Usar View Transition API se disponível
    if (document.startViewTransition) {
      document.startViewTransition(switchTheme)
    } else {
      switchTheme()
    }
  }


  // Só renderiza após montar para evitar problemas de hidratação
  if (!mounted) {
    return (
      <button
        className={`
          relative h-10 w-10 p-0 rounded-xl transition-all duration-300
          bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20
          hover:from-primary-100 hover:to-primary-200 dark:hover:from-primary-800/30 dark:hover:to-primary-700/30
          flex items-center justify-center text-primary-600 dark:text-primary-400
          border border-primary-200/50 dark:border-primary-600/30 shadow-sm backdrop-blur-sm
          ${className}
        `}
        aria-label="Mudança de tema"
        disabled
      >
        <Sun className="w-4 h-4" />
      </button>
    )
  }

  // Determina se está no modo escuro baseado no tema atual
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative h-10 w-10 p-0 rounded-xl transition-all duration-300 group overflow-hidden
        bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20
        hover:from-primary-100 hover:to-primary-200 dark:hover:from-primary-800/30 dark:hover:to-primary-700/30
        flex items-center justify-center border border-primary-200/50 dark:border-primary-600/30
        shadow-lg hover:shadow-xl backdrop-blur-sm hover:scale-105 active:scale-95
        ${isToggling ? 'scale-95' : ''}
        ${className}
      `}
      aria-label={`Mudar para tema ${isDark ? 'claro' : 'escuro'}`}
      title={`Mudar para tema ${isDark ? 'claro' : 'escuro'}`}
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-primary-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl blur-sm" />
      
      {/* Icons container */}
      <div className="relative w-5 h-5">
        <div className={`absolute inset-0 transition-all duration-500 ${
          isDark ? 'rotate-180 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
        }`}>
          <Sun className="w-5 h-5 text-amber-500 drop-shadow-sm" />
        </div>
        <div className={`absolute inset-0 transition-all duration-500 ${
          isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-180 scale-0 opacity-0'
        }`}>
          <Moon className="w-5 h-5 text-blue-400 drop-shadow-sm" />
        </div>
      </div>
    </button>
  )
}

export default ThemeToggle