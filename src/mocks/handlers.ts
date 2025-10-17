import { http, HttpResponse } from 'msw'

export const handlers = [
  // Analytics data
  http.get('/api/analytics/chart', () => {
    const data = Array.from({ length: 12 }).map((_, i) => ({
      month: `M${i+1}`,
      users: Math.round(Math.random() * 1000) + 500,
      revenue: Math.round(Math.random() * 50000) + 10000,
      conversion: Math.round(Math.random() * 5) + 2,
    }))
    
    return HttpResponse.json({ data })
  }),

  // Dashboard KPIs
  http.get('/api/dashboard/kpis', () => {
    return HttpResponse.json({
      totalUsers: 12400,
      conversion: 4.7,
      revenue: 182000,
      growth: 12.5,
    })
  }),

  // Notifications
  http.get('/api/notifications', () => {
    const notifications = Array.from({ length: 8 }).map((_, i) => ({
      id: `notif-${i+1}`,
      title: `Notificação ${i+1}`,
      message: 'Seu relatório semanal está pronto para revisão.',
      type: ['info', 'success', 'warning', 'error'][i % 4] as 'info' | 'success' | 'warning' | 'error',
      read: i > 2,
      createdAt: new Date(Date.now() - i * 3600000).toISOString(),
    }))
    
    return HttpResponse.json({ notifications })
  }),

  // Table data
  http.get('/api/tables/users', () => {
    const users = Array.from({ length: 50 }).map((_, i) => ({
      id: i + 1,
      name: `Usuário ${i + 1}`,
      email: `user${i + 1}@example.com`,
      status: Math.random() > 0.3 ? 'Ativo' : 'Inativo',
      lastLogin: new Date(Date.now() - Math.random() * 30 * 24 * 3600000).toISOString(),
    }))
    
    return HttpResponse.json({ users })
  }),
]
