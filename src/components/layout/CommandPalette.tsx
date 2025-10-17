import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Home, BarChart3, Images, FileText, Table, Bell, Settings, Command } from 'lucide-react'
import { cn } from '../../lib/cn'

interface Command {
  id: string
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  href: string
  keywords: string[]
}

const commands: Command[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/', keywords: ['home', 'inicio'] },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, href: '/analytics', keywords: ['graficos', 'relatorios'] },
  { id: 'gallery', label: 'Gallery', icon: Images, href: '/gallery', keywords: ['imagens', 'fotos'] },
  { id: 'forms', label: 'Forms', icon: FileText, href: '/forms', keywords: ['formularios', 'cadastro'] },
  { id: 'tables', label: 'Tables', icon: Table, href: '/tables', keywords: ['tabelas', 'dados'] },
  { id: 'notifications', label: 'Notifications', icon: Bell, href: '/notifications', keywords: ['notificacoes', 'alertas'] },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/settings', keywords: ['configuracoes', 'preferencias'] },
]

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const filteredCommands = commands.filter(cmd =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.keywords.some(keyword => keyword.toLowerCase().includes(query.toLowerCase()))
  )

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIndex(0)
    }
  }, [open])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return

      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length)
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (filteredCommands[selectedIndex]) {
          window.location.href = filteredCommands[selectedIndex].href
          onClose()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, selectedIndex, filteredCommands, onClose])

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-start justify-center pt-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        
        {/* Modal */}
        <motion.div
          className="relative w-full max-w-2xl mx-4"
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="glass ringed rounded-modal overflow-hidden">
            {/* Search Input */}
            <div className="flex items-center gap-3 p-4 border-b border-white/10">
              <Search size={20} className="text-muted" />
              <input
                type="text"
                placeholder="Digite um comando ou pesquise..."
                className="flex-1 bg-transparent outline-none placeholder:text-muted"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              <kbd className="px-2 py-1 bg-white/10 text-xs rounded">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto">
              {filteredCommands.length === 0 ? (
                <div className="p-8 text-center text-muted">
                  <Command size={48} className="mx-auto mb-4 opacity-50" />
                  <p>Nenhum comando encontrado</p>
                </div>
              ) : (
                <div className="py-2">
                  {filteredCommands.map((command, index) => {
                    const Icon = command.icon
                    return (
                      <a
                        key={command.id}
                        href={command.href}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors",
                          index === selectedIndex && "bg-white/10"
                        )}
                        onClick={onClose}
                      >
                        <Icon size={20} className="text-muted" />
                        <span className="flex-1">{command.label}</span>
                        <kbd className="px-2 py-1 bg-white/10 text-xs rounded">
                          ↵
                        </kbd>
                      </a>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-white/10 text-xs text-muted">
              <div className="flex items-center justify-between">
                <span>Navegue com ↑↓ e pressione ↵ para selecionar</span>
                <div className="flex items-center gap-4">
                  <span>↑↓ navegar</span>
                  <span>↵ selecionar</span>
                  <span>esc fechar</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
