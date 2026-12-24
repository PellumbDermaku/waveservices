import { HiMoon, HiSun } from 'react-icons/hi2'
import { useTheme } from '@/app/useTheme'
import { Button } from '@/components/ui/Button'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className={className}
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Helle Ansicht aktivieren' : 'Dunkle Ansicht aktivieren'}
    >
      {theme === 'dark' ? <HiSun className="size-4" /> : <HiMoon className="size-4" />}
    </Button>
  )
}
