import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  User, 
  Palette, 
  Bell, 
  Shield, 
  Globe, 
  Monitor, 
  Sun, 
  Moon,
  Upload,
  Save,
  Download
} from 'lucide-react'
import { Button } from '../../components/ui/button'
import { useTheme } from '../../app/providers'

export function SettingsPage() {
  const { theme, setTheme, resolved } = useTheme()
  const [activeTab, setActiveTab] = useState('profile')
  const [profile, setProfile] = useState({
    name: 'João Silva',
    email: 'joao@example.com',
    bio: 'Desenvolvedor frontend apaixonado por UI/UX',
    location: 'São Paulo, SP',
    website: 'https://joaosilva.dev',
  })

  const tabs = [
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'appearance', label: 'Aparência', icon: Palette },
    { id: 'notifications', label: 'Notificações', icon: Bell },
    { id: 'privacy', label: 'Privacidade', icon: Shield },
    { id: 'language', label: 'Idioma', icon: Globe },
  ]

  const handleSaveProfile = () => {
    alert('Perfil salvo com sucesso!')
  }

  const handleExportData = () => {
    alert('Dados exportados com sucesso!')
  }

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div 
        className="glass rounded-card p-6 mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-semibold mb-2">Configurações</h1>
        <p className="text-muted">Gerencie suas preferências e configurações da conta</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div 
          className="lg:col-span-1"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="glass rounded-card p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === tab.id 
                        ? 'bg-accent text-black' 
                        : 'hover:bg-white/10'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div 
          className="lg:col-span-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="glass rounded-card p-6">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold">Perfil</h2>
                  <Button onClick={handleSaveProfile} className="flex items-center gap-2">
                    <Save size={16} />
                    Salvar
                  </Button>
                </div>

                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center text-black text-2xl font-bold">
                      JS
                    </div>
                    <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                      <Upload size={16} />
                    </button>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{profile.name}</h3>
                    <p className="text-muted">{profile.email}</p>
                    <p className="text-sm text-muted mt-1">Membro desde Janeiro 2024</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted mb-1">Nome completo</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-1">E-mail</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-1">Localização</label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                      className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-1">Website</label>
                    <input
                      type="url"
                      value={profile.website}
                      onChange={(e) => setProfile(prev => ({ ...prev, website: e.target.value }))}
                      className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1">Bio</label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                    rows={3}
                    className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 py-2 focus:outline-none focus:ring-accent/50"
                  />
                </div>
              </motion.div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-semibold">Aparência</h2>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium mb-3">Tema</h3>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { key: 'light', label: 'Claro', icon: Sun },
                        { key: 'dark', label: 'Escuro', icon: Moon },
                        { key: 'system', label: 'Sistema', icon: Monitor },
                      ].map(({ key, label, icon: Icon }) => (
                        <button
                          key={key}
                          onClick={() => setTheme(key as 'light' | 'dark' | 'system')}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            theme === key
                              ? 'border-accent bg-accent/10'
                              : 'border-white/20 hover:border-white/40'
                          }`}
                        >
                          <Icon size={24} className="mx-auto mb-2" />
                          <div className="text-sm font-medium">{label}</div>
                          <div className="text-xs text-muted">
                            {key === 'system' ? 'Segue o sistema' : `Tema ${label.toLowerCase()}`}
                          </div>
                        </button>
                      ))}
                    </div>
                    <p className="text-sm text-muted mt-2">
                      Tema atual: <strong>{resolved}</strong> ({theme})
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-3">Densidade da Interface</h3>
                    <div className="space-y-2">
                      {[
                        { key: 'compact', label: 'Compacta', description: 'Menos espaçamento, mais conteúdo' },
                        { key: 'comfortable', label: 'Confortável', description: 'Espaçamento equilibrado' },
                        { key: 'spacious', label: 'Espaçosa', description: 'Mais espaçamento, mais respiração' },
                      ].map(({ key, label, description }) => (
                        <label key={key} className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 cursor-pointer">
                          <input type="radio" name="density" value={key} className="accent-cyan-400" />
                          <div>
                            <div className="font-medium">{label}</div>
                            <div className="text-sm text-muted">{description}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-semibold">Notificações</h2>

                <div className="space-y-4">
                  {[
                    { key: 'email', label: 'E-mail', description: 'Receber notificações por e-mail' },
                    { key: 'push', label: 'Push', description: 'Notificações push no navegador' },
                    { key: 'sms', label: 'SMS', description: 'Notificações por SMS' },
                    { key: 'newsletter', label: 'Newsletter', description: 'Receber newsletter semanal' },
                  ].map(({ key, label, description }) => (
                    <div key={key} className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                      <div>
                        <div className="font-medium">{label}</div>
                        <div className="text-sm text-muted">{description}</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked={key === 'email'} />
                        <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Privacy Tab */}
            {activeTab === 'privacy' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-semibold">Privacidade</h2>

                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-white/5">
                    <h3 className="font-medium mb-2">Dados da Conta</h3>
                    <p className="text-sm text-muted mb-4">
                      Gerencie seus dados pessoais e configurações de privacidade
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={handleExportData}>
                        <Download size={16} className="mr-2" />
                        Exportar Dados
                      </Button>
                      <Button variant="outline" className="text-red-400 hover:text-red-300">
                        Excluir Conta
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {[
                      { key: 'analytics', label: 'Analytics', description: 'Permitir coleta de dados de uso para melhorar o produto' },
                      { key: 'cookies', label: 'Cookies', description: 'Aceitar cookies para personalização' },
                      { key: 'marketing', label: 'Marketing', description: 'Receber comunicações de marketing' },
                    ].map(({ key, label, description }) => (
                      <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                        <div>
                          <div className="font-medium">{label}</div>
                          <div className="text-sm text-muted">{description}</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked={key === 'analytics'} />
                          <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Language Tab */}
            {activeTab === 'language' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-semibold">Idioma e Região</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted mb-1">Idioma</label>
                    <select className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50">
                      <option value="pt-BR">Português (Brasil)</option>
                      <option value="en-US">English (US)</option>
                      <option value="es-ES">Español</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-1">Fuso Horário</label>
                    <select className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50">
                      <option value="America/Sao_Paulo">São Paulo (GMT-3)</option>
                      <option value="America/New_York">New York (GMT-5)</option>
                      <option value="Europe/London">London (GMT+0)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1">Formato de Data</label>
                  <select className="w-full bg-white/5 ring-1 ring-white/10 rounded-md px-3 h-10 focus:outline-none focus:ring-accent/50">
                    <option value="dd/MM/yyyy">DD/MM/AAAA</option>
                    <option value="MM/dd/yyyy">MM/DD/AAAA</option>
                    <option value="yyyy-MM-dd">AAAA-MM-DD</option>
                  </select>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default SettingsPage