import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Home, 
  BarChart3, 
  Images, 
  FileText, 
  Table, 
  Bell, 
  Settings,
  ChevronLeft,
  ChevronRight,
  User
} from 'lucide-react'
import { cn } from '../../lib/cn'

const menuItems = [
  { icon: Home, label: 'Dashboard', href: '/', badge: null },
  { icon: BarChart3, label: 'Analytics', href: '/analytics', badge: 'New' },
  { icon: Images, label: 'Gallery', href: '/gallery', badge: null },
  { icon: FileText, label: 'Forms', href: '/forms', badge: null },
  { icon: Table, label: 'Tables', href: '/tables', badge: null },
  { icon: Bell, label: 'Notifications', href: '/notifications', badge: '3' },
  { icon: Settings, label: 'Settings', href: '/settings', badge: null },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <motion.aside 
      className="glass ringed p-4 flex flex-col h-screen"
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 bg-primary-gradient rounded-lg flex items-center justify-center text-black font-bold">
          M
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span className="font-semibold text-lg">Modern UI</span>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={onToggle}
          className="ml-auto p-1 hover:bg-white/10 rounded-md transition-colors"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <SidebarItem key={item.href} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* User Card */}
      <div className="mt-auto">
        <div className={cn(
          "flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors",
          collapsed ? "justify-center" : ""
        )}>
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <User size={16} className="text-black" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="flex-1 min-w-0"
              >
                <div className="text-sm font-medium truncate">Usuário</div>
                <div className="text-xs text-muted truncate">admin@example.com</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  )
}

interface SidebarItemProps {
  item: typeof menuItems[0]
  collapsed: boolean
}

function SidebarItem({ item, collapsed }: SidebarItemProps) {
  const Icon = item.icon
  
  return (
    <a
      href={item.href}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors group relative",
        collapsed ? "justify-center" : ""
      )}
    >
      <Icon size={20} className="flex-shrink-0" />
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
            className="flex-1 min-w-0 flex items-center justify-between"
          >
            <span className="truncate">{item.label}</span>
            {item.badge && (
              <span className="bg-accent text-black text-xs px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Tooltip for collapsed state */}
      {collapsed && (
        <div className="absolute left-full ml-2 px-2 py-1 bg-black/80 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
          {item.label}
          {item.badge && ` (${item.badge})`}
        </div>
      )}
    </a>
  )
}
