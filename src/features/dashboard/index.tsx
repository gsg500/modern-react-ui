import { motion } from 'framer-motion'
import { Button } from '../../components/ui/button'
import { useAppStore } from '../../lib/store'

export function DashboardPage() {
  const { addNotification } = useAppStore()

  const handleAddNotification = () => {
    addNotification({
      title: 'Nova notificação',
      message: 'Esta é uma notificação de teste!',
      type: 'info'
    })
  }

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-modal p-10 glass ringed">
        <motion.div
          className="absolute inset-0 bg-primary-gradient opacity-20 blur-3xl"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.25 }}
          transition={{ duration: 1.2 }}
        />
        <div className="relative z-10">
          <h1 className="text-4xl font-semibold tracking-tight">Painel Moderno</h1>
          <p className="text-muted mt-2 max-w-2xl">
            KPIs em tempo real, gráficos suaves e microinterações elegantes.
          </p>
          <div className="mt-6 flex gap-3">
            <Button>Explorar</Button>
            <Button variant="outline">Documentação</Button>
            <Button variant="ghost" onClick={handleAddNotification}>
              Testar Notificação
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {[
          { label: 'Usuários', value: '12.4K', change: '+12%' },
          { label: 'Conversão', value: '4.7%', change: '+0.3%' },
          { label: 'Receita', value: 'R$ 182K', change: '+8.2%' },
        ].map((kpi, index) => (
          <motion.div
            key={kpi.label}
            className="col-span-12 md:col-span-4 glass rounded-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
          >
            <div className="text-sm text-muted">{kpi.label}</div>
            <div className="text-3xl mt-2 font-semibold bg-primary-gradient bg-clip-text text-transparent">
              {kpi.value}
            </div>
            <div className="text-sm text-green-400 mt-1">{kpi.change}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 glass rounded-card p-6">
          <h3 className="text-lg font-semibold mb-4">Atividade Recente</h3>
          <div className="space-y-3">
            {[
              { action: 'Novo usuário cadastrado', time: '2 min atrás' },
              { action: 'Relatório gerado', time: '15 min atrás' },
              { action: 'Configuração atualizada', time: '1 hora atrás' },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <span>{item.action}</span>
                <span className="text-sm text-muted">{item.time}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 glass rounded-card p-6">
          <h3 className="text-lg font-semibold mb-4">Status do Sistema</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Servidor</span>
              <span className="text-green-400 text-sm">Online</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Banco de Dados</span>
              <span className="text-green-400 text-sm">Conectado</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">API</span>
              <span className="text-green-400 text-sm">Funcionando</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage