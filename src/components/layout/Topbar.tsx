import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Sun, Moon, Monitor, Command } from 'lucide-react'
import { useTheme } from '../../app/providers'
import { Button } from '../ui/button'
import { cn } from '../../lib/cn'

interface TopbarProps {
  onCommandOpen: () => void
}

export function Topbar({ onCommandOpen }: TopbarProps) {
  const { theme, setTheme } = useTheme()
  const [searchFocused, setSearchFocused] = useState(false)

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault()
        onCommandOpen()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onCommandOpen])

  // const themeIcon = resolved === 'dark' ? Sun : Moon

  return (
    <motion.div 
      className="glass ringed rounded-card p-4 mb-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between">
        {/* Search */}
        <div className="flex-1 max-w-md relative">
          <div className={cn(
            "flex items-center gap-3 px-4 py-2 rounded-lg bg-white/5 ring-1 ring-white/10 transition-all",
            searchFocused && "ring-accent/50 bg-white/10"
          )}>
            <Search size={18} className="text-muted" />
            <input
              type="text"
              placeholder="Buscar... (Ctrl+K)"
              className="flex-1 bg-transparent outline-none placeholder:text-muted"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
            <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 bg-white/10 text-xs rounded">
              <Command size={12} />
              K
            </kbd>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <div className="flex items-center bg-white/5 rounded-lg p-1">
            <Button
              variant={theme === 'light' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTheme('light')}
              className="h-8 px-3"
            >
              <Sun size={16} />
            </Button>
            <Button
              variant={theme === 'dark' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTheme('dark')}
              className="h-8 px-3"
            >
              <Moon size={16} />
            </Button>
            <Button
              variant={theme === 'system' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTheme('system')}
              className="h-8 px-3"
            >
              <Monitor size={16} />
            </Button>
          </div>

          {/* Command Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onCommandOpen}
            className="hidden sm:flex items-center gap-2"
          >
            <Command size={16} />
            <span>Comandos</span>
            <kbd className="ml-1 px-1.5 py-0.5 bg-white/10 text-xs rounded">
              ⌘K
            </kbd>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
