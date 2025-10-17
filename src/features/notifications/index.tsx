import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Check, Trash2, Archive, Filter } from 'lucide-react'
import { Button } from '../../components/ui/button'
import { useAppStore } from '../../lib/store'

type Notification = {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  archived: boolean
  createdAt: Date
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Bem-vindo ao sistema!',
    message: 'Sua conta foi criada com sucesso. Explore todas as funcionalidades disponíveis.',
    type: 'success',
    read: false,
    archived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 5), // 5 min ago
  },
  {
    id: '2',
    title: 'Atualização disponível',
    message: 'Uma nova versão do sistema está disponível. Recomendamos atualizar para melhor performance.',
    type: 'info',
    read: false,
    archived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 min ago
  },
  {
    id: '3',
    title: 'Relatório gerado',
    message: 'Seu relatório mensal foi gerado e está pronto para download.',
    type: 'success',
    read: true,
    archived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
  },
  {
    id: '4',
    title: 'Manutenção programada',
    message: 'O sistema passará por manutenção no domingo às 02:00. Algumas funcionalidades podem ficar indisponíveis.',
    type: 'warning',
    read: true,
    archived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
  },
  {
    id: '5',
    title: 'Falha no sistema',
    message: 'Detectamos uma falha temporária no sistema. Nossa equipe está trabalhando para resolver.',
    type: 'error',
    read: false,
    archived: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
  },
]

export function NotificationsPage() {
  const { addNotification } = useAppStore()
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [filter, setFilter] = useState<'all' | 'unread' | 'archived'>('all')
  const [selectedNotifications, setSelectedNotifications] = useState<Set<string>>(new Set())

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.read && !notification.archived
    if (filter === 'archived') return notification.archived
    return !notification.archived
  })

  const unreadCount = notifications.filter(n => !n.read && !n.archived).length

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const handleMarkAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    )
  }

  const handleArchive = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, archived: true } : n)
    )
  }

  const handleDelete = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const handleSelectNotification = (id: string) => {
    const newSelected = new Set(selectedNotifications)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedNotifications(newSelected)
  }

  // const handleSelectAll = () => {
  //   if (selectedNotifications.size === filteredNotifications.length) {
  //     setSelectedNotifications(new Set())
  //   } else {
  //     setSelectedNotifications(new Set(filteredNotifications.map(n => n.id)))
  //   }
  // }

  const handleBulkAction = (action: 'read' | 'archive' | 'delete') => {
    if (selectedNotifications.size === 0) return

    setNotifications(prev => {
      const selectedIds = Array.from(selectedNotifications)
      return prev.map(n => {
        if (selectedIds.includes(n.id)) {
          switch (action) {
            case 'read':
              return { ...n, read: true }
            case 'archive':
              return { ...n, archived: true }
            case 'delete':
              return null
            default:
              return n
          }
        }
        return n
      }).filter(Boolean) as Notification[]
    })

    setSelectedNotifications(new Set())
  }

  const getTypeIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return '✅'
      case 'warning':
        return '⚠️'
      case 'error':
        return '❌'
      default:
        return 'ℹ️'
    }
  }

  // const getTypeColor = (type: Notification['type']) => {
  //   switch (type) {
  //     case 'success':
  //       return 'text-green-400'
  //     case 'warning':
  //       return 'text-yellow-400'
  //     case 'error':
  //       return 'text-red-400'
  //     default:
  //       return 'text-blue-400'
  //   }
  // }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Agora mesmo'
    if (diffInMinutes < 60) return `${diffInMinutes} min atrás`
    
    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours}h atrás`
    
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays} dias atrás`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        className="glass rounded-card p-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Bell size={24} />
            <h2 className="text-2xl font-semibold">Notificações</h2>
            {unreadCount > 0 && (
              <span className="bg-accent text-black px-2 py-1 rounded-full text-sm font-medium">
                {unreadCount}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => addNotification({
                title: 'Notificação de teste',
                message: 'Esta é uma notificação criada dinamicamente!',
                type: 'info'
              })}
            >
              Nova Notificação
            </Button>
            {unreadCount > 0 && (
              <Button onClick={handleMarkAllAsRead}>
                Marcar todas como lidas
              </Button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-muted" />
          <div className="flex gap-1">
            {[
              { key: 'all', label: 'Todas' },
              { key: 'unread', label: 'Não lidas' },
              { key: 'archived', label: 'Arquivadas' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key as 'all' | 'unread' | 'archived')}
                className={`px-3 py-1 rounded-md text-sm transition-colors ${
                  filter === key 
                    ? 'bg-accent text-black' 
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Bulk Actions */}
      {selectedNotifications.size > 0 && (
        <motion.div 
          className="glass rounded-card p-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted">
              {selectedNotifications.size} notificação(ões) selecionada(s)
            </span>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleBulkAction('read')}
              >
                <Check size={16} className="mr-1" />
                Marcar como lida
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleBulkAction('archive')}
              >
                <Archive size={16} className="mr-1" />
                Arquivar
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleBulkAction('delete')}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={16} className="mr-1" />
                Excluir
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Notifications List */}
      <div className="space-y-3">
        <AnimatePresence>
          {filteredNotifications.length === 0 ? (
            <motion.div 
              className="glass rounded-card p-12 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Bell size={48} className="mx-auto mb-4 text-muted opacity-50" />
              <h3 className="text-lg font-semibold mb-2">Nenhuma notificação</h3>
              <p className="text-muted">
                {filter === 'unread' 
                  ? 'Você não tem notificações não lidas'
                  : filter === 'archived'
                  ? 'Você não tem notificações arquivadas'
                  : 'Você não tem notificações no momento'
                }
              </p>
            </motion.div>
          ) : (
            filteredNotifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                className={`glass rounded-card p-4 transition-all ${
                  selectedNotifications.has(notification.id) ? 'ring-2 ring-accent/50' : ''
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={selectedNotifications.has(notification.id)}
                    onChange={() => handleSelectNotification(notification.id)}
                    className="mt-1 accent-cyan-400"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getTypeIcon(notification.type)}</span>
                        <h3 className={`font-semibold ${!notification.read ? 'text-white' : 'text-muted'}`}>
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                        )}
                      </div>
                      <span className="text-xs text-muted">
                        {formatTimeAgo(notification.createdAt)}
                      </span>
                    </div>
                    
                    <p className="text-muted mt-1 text-sm">
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center gap-2 mt-3">
                      {!notification.read && (
                        <button
                          onClick={() => handleMarkAsRead(notification.id)}
                          className="text-xs px-2 py-1 bg-white/10 hover:bg-white/20 rounded transition-colors"
                        >
                          Marcar como lida
                        </button>
                      )}
                      <button
                        onClick={() => handleArchive(notification.id)}
                        className="text-xs px-2 py-1 bg-white/10 hover:bg-white/20 rounded transition-colors"
                      >
                        Arquivar
                      </button>
                      <button
                        onClick={() => handleDelete(notification.id)}
                        className="text-xs px-2 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded transition-colors"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default NotificationsPage