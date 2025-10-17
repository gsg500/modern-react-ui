import { useState, useEffect } from 'react'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, ComposedChart, Area, PieChart, Pie, Cell } from 'recharts'
import { motion } from 'framer-motion'

// const COLORS = ['#6EE7F9', '#A78BFA', '#22D3EE', '#10B981', '#F59E0B']

export function AnalyticsPage() {
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      const data = Array.from({ length: 12 }).map((_, i) => ({
        name: `M${i+1}`,
        users: Math.round(Math.random() * 1000) + 500,
        revenue: Math.round(Math.random() * 50000) + 10000,
        conversion: Math.round(Math.random() * 5) + 2,
        sessions: Math.round(Math.random() * 2000) + 1000,
      }))
      setChartData(data)
      setLoading(false)
    }, 1000)
  }, [])

  const pieData = [
    { name: 'Desktop', value: 65, color: '#6EE7F9' },
    { name: 'Mobile', value: 25, color: '#A78BFA' },
    { name: 'Tablet', value: 10, color: '#22D3EE' },
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="glass rounded-card p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-white/10 rounded w-1/4 mb-4"></div>
            <div className="h-80 bg-white/5 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <motion.div 
        className="glass rounded-card p-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold">Analytics</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-accent text-black rounded-md text-sm">Últimos 30 dias</button>
            <button className="px-3 py-1 bg-white/10 rounded-md text-sm">Últimos 90 dias</button>
            <button className="px-3 py-1 bg-white/10 rounded-md text-sm">Último ano</button>
          </div>
        </div>
      </motion.div>

      {/* Gráfico Principal */}
      <motion.div 
        className="glass rounded-card p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="text-lg font-semibold mb-4">Métricas Combinadas</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData}>
              <XAxis dataKey="name" stroke="#7A8699" />
              <YAxis yAxisId="left" stroke="#7A8699" />
              <YAxis yAxisId="right" orientation="right" stroke="#7A8699" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(16, 22, 34, 0.95)', 
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: 'white'
                }} 
              />
              <Legend />
              <Area 
                yAxisId="left"
                type="monotone" 
                dataKey="sessions" 
                fill="#22D3EE33" 
                stroke="#22D3EE" 
                name="Sessões"
              />
              <Bar 
                yAxisId="left"
                dataKey="users" 
                barSize={16} 
                fill="#6EE7F9" 
                name="Usuários"
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="revenue" 
                stroke="#A78BFA" 
                strokeWidth={2} 
                name="Receita (R$)"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Gráficos Secundários */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          className="glass rounded-card p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold mb-4">Conversão por Mês</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis dataKey="name" stroke="#7A8699" />
                <YAxis stroke="#7A8699" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(16, 22, 34, 0.95)', 
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    color: 'white'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="conversion" 
                  stroke="#10B981" 
                  strokeWidth={3}
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          className="glass rounded-card p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold mb-4">Dispositivos</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(16, 22, 34, 0.95)', 
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    color: 'white'
                  }} 
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AnalyticsPage