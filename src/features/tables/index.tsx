import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Download, Edit, Trash2, Check, X } from 'lucide-react'
import { Button } from '../../components/ui/button'

type User = {
  id: number
  name: string
  email: string
  status: 'Ativo' | 'Inativo'
  lastLogin: string
  role: string
}

const mockUsers: User[] = Array.from({ length: 50 }).map((_, i) => ({
  id: i + 1,
  name: `Usuário ${i + 1}`,
  email: `user${i + 1}@example.com`,
  status: Math.random() > 0.3 ? 'Ativo' : 'Inativo',
  lastLogin: new Date(Date.now() - Math.random() * 30 * 24 * 3600000).toISOString(),
  role: ['Admin', 'User', 'Moderator'][Math.floor(Math.random() * 3)],
}))

export function TablesPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'Ativo' | 'Inativo'>('all')
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set())
  const [editingRow, setEditingRow] = useState<number | null>(null)
  const [sortField, setSortField] = useState<keyof User>('id')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

  const filteredAndSortedUsers = useMemo(() => {
    const filtered = mockUsers.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) ||
                           user.email.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter
      return matchesSearch && matchesStatus
    })

    return filtered.sort((a, b) => {
      const aVal = a[sortField]
      const bVal = b[sortField]
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc' 
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal)
      }
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal
      }
      
      return 0
    })
  }, [search, statusFilter, sortField, sortDirection])

  const handleSort = (field: keyof User) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const handleSelectAll = () => {
    if (selectedRows.size === filteredAndSortedUsers.length) {
      setSelectedRows(new Set())
    } else {
      setSelectedRows(new Set(filteredAndSortedUsers.map(user => user.id)))
    }
  }

  const handleSelectRow = (id: number) => {
    const newSelected = new Set(selectedRows)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedRows(newSelected)
  }

  const handleDeleteSelected = () => {
    if (selectedRows.size > 0) {
      if (confirm(`Tem certeza que deseja excluir ${selectedRows.size} usuário(s)?`)) {
        // Simular exclusão
        setSelectedRows(new Set())
        alert('Usuários excluídos com sucesso!')
      }
    }
  }

  const handleEdit = (id: number) => {
    setEditingRow(editingRow === id ? null : id)
  }

  const handleSaveEdit = () => {
    // Simular salvamento
    setEditingRow(null)
    alert('Usuário atualizado com sucesso!')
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
          <h2 className="text-2xl font-semibold">Tabela de Usuários</h2>
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center gap-2">
              <Download size={16} />
              Exportar
            </Button>
            {selectedRows.size > 0 && (
              <Button 
                variant="outline" 
                onClick={handleDeleteSelected}
                className="flex items-center gap-2 text-red-400 hover:text-red-300"
              >
                <Trash2 size={16} />
                Excluir ({selectedRows.size})
              </Button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Buscar usuários..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 ring-1 ring-white/10 rounded-lg focus:outline-none focus:ring-accent/50"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'Ativo' | 'Inativo')}
            className="px-3 py-2 bg-white/5 ring-1 ring-white/10 rounded-lg focus:outline-none focus:ring-accent/50"
          >
            <option value="all">Todos os status</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>
        </div>
      </motion.div>

      {/* Table */}
      <motion.div 
        className="glass rounded-card overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-white/5">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedRows.size === filteredAndSortedUsers.length && filteredAndSortedUsers.length > 0}
                    onChange={handleSelectAll}
                    className="accent-cyan-400"
                  />
                </th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-white/10 transition-colors"
                  onClick={() => handleSort('id')}
                >
                  ID {sortField === 'id' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-white/10 transition-colors"
                  onClick={() => handleSort('name')}
                >
                  Nome {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-white/10 transition-colors"
                  onClick={() => handleSort('email')}
                >
                  E-mail {sortField === 'email' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-white/10 transition-colors"
                  onClick={() => handleSort('status')}
                >
                  Status {sortField === 'status' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th 
                  className="px-4 py-3 text-left cursor-pointer hover:bg-white/10 transition-colors"
                  onClick={() => handleSort('role')}
                >
                  Função {sortField === 'role' && (sortDirection === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-4 py-3 text-left">Último Login</th>
                <th className="px-4 py-3 text-left">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedUsers.map((user, index) => (
                <motion.tr
                  key={user.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRows.has(user.id)}
                      onChange={() => handleSelectRow(user.id)}
                      className="accent-cyan-400"
                    />
                  </td>
                  <td className="px-4 py-3 font-mono text-muted">{user.id}</td>
                  <td className="px-4 py-3">
                    {editingRow === user.id ? (
                      <input
                        type="text"
                        defaultValue={user.name}
                        className="bg-white/5 ring-1 ring-white/10 rounded px-2 py-1 w-full"
                      />
                    ) : (
                      user.name
                    )}
                  </td>
                  <td className="px-4 py-3 text-muted">{user.email}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.status === 'Ativo' 
                        ? 'bg-emerald-500/20 text-emerald-300' 
                        : 'bg-zinc-500/20 text-zinc-300'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted">{user.role}</td>
                  <td className="px-4 py-3 text-muted">
                    {new Date(user.lastLogin).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {editingRow === user.id ? (
                        <>
                          <button
                            onClick={handleSaveEdit}
                            className="p-1 hover:bg-white/10 rounded transition-colors text-green-400"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={() => setEditingRow(null)}
                            className="p-1 hover:bg-white/10 rounded transition-colors text-red-400"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleEdit(user.id)}
                          className="p-1 hover:bg-white/10 rounded transition-colors"
                        >
                          <Edit size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between">
          <div className="text-sm text-muted">
            Mostrando {filteredAndSortedUsers.length} de {mockUsers.length} usuários
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Anterior
            </Button>
            <span className="px-3 py-1 bg-accent text-black rounded text-sm">1</span>
            <Button variant="outline" size="sm">
              Próximo
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default TablesPage