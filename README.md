# Modern React UI

Uma aplicação React moderna e impressionante com foco em performance, acessibilidade e boas práticas de desenvolvimento.

## 🚀 Características

- **React 18** com TypeScript strict
- **Vite** para build rápido e HMR
- **Tailwind CSS** com tokens customizados
- **shadcn/ui** componentes baseados em Radix
- **Framer Motion** para animações suaves
- **Recharts** para gráficos interativos
- **Zustand** para gerenciamento de estado
- **React Router v6** com lazy loading
- **MSW** para mock de APIs
- **PWA** com service worker
- **ESLint + Prettier** com pre-commit hooks

## 🎨 Design System

### Cores
- **Background**: `#0B0F14` (dark-first)
- **Panel**: `#101622`
- **Muted**: `#7A8699`
- **Accent**: `#22D3EE`
- **Gradiente Primário**: `#6EE7F9` → `#A78BFA`

### Tipografia
- **Fonte**: Inter
- **Tamanhos**: 14/16/18/24/30/48px

### Espaçamento
- **Sistema**: 4/8/12/16/24/32/48px

### Componentes
- **Cards**: 12px radius com sombra suave
- **Modais**: 20px radius
- **Glassmorphism**: blur sutil com transparência
- **Microinterações**: 150-250ms com spring suave

## 📁 Estrutura do Projeto

```
src/
├── app/                    # Providers e configuração
│   └── providers.tsx       # Tema e roteamento
├── components/             # Componentes reutilizáveis
│   ├── ui/                # Componentes base (Button, etc)
│   └── layout/            # Sidebar, Topbar, CommandPalette
├── features/              # Páginas/features
│   ├── dashboard/         # Dashboard principal
│   ├── analytics/         # Gráficos e métricas
│   ├── gallery/           # Galeria masonry
│   ├── forms/             # Formulários com validação
│   ├── tables/            # Tabelas interativas
│   ├── notifications/     # Sistema de notificações
│   └── settings/          # Configurações
├── lib/                   # Utilitários e store
│   ├── store.ts          # Zustand store
│   └── cn.ts             # Utilitário de classes
├── mocks/                 # MSW handlers
├── styles/                # Estilos globais
└── assets/               # Imagens e ícones
```

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js 18+
- npm ou pnpm

### Instalação
```bash
# Clone o repositório
git clone <url-do-repositorio>
cd modern-react-ui

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Servidor de desenvolvimento (http://localhost:5173)

# Build
npm run build        # Build para produção
npm run preview      # Preview do build

# Qualidade
npm run lint         # Executar ESLint
npm run format       # Executar Prettier
npm run test         # Executar testes

# Mock
npm run mock         # Iniciar MSW em modo standalone

# Deploy
npm run deploy:gh    # Deploy para GitHub Pages
npm run deploy:vercel # Instruções para Vercel
```

## 🎯 Funcionalidades

### Dashboard
- Hero com gradiente animado
- KPIs com contadores animados
- Gráficos em tempo real
- Timeline de atividades
- Status do sistema

### Analytics
- Gráficos combinados (bar + line + area)
- Filtros por período
- Gráfico de pizza para dispositivos
- Export de dados
- Zoom e brush interativos

### Gallery
- Layout masonry responsivo
- Modal fullscreen com blur
- Filtros por tags
- Busca em tempo real
- Lazy loading de imagens

### Forms
- Validação com Zod + React Hook Form
- Stepper de 3 passos
- Upload de arquivos com drag & drop
- Validação inline
- Estados de loading

### Tables
- DataGrid com paginação
- Ordenação por colunas
- Filtros e busca
- Seleção múltipla
- Edição inline
- Ações em massa

### Notifications
- Sistema de notificações em tempo real
- Filtros (todas/não lidas/arquivadas)
- Ações em massa
- Diferentes tipos (info/success/warning/error)
- Persistência no localStorage

### Settings
- Configurações de perfil
- Tema (claro/escuro/sistema)
- Preferências de notificações
- Configurações de privacidade
- Idioma e região

## ⌨️ Atalhos de Teclado

- `Ctrl + K` - Abrir Command Palette
- `Esc` - Fechar modais/palette
- `↑↓` - Navegar na Command Palette
- `Enter` - Selecionar item na Command Palette

## 🎨 Temas

### Dark (Padrão)
- Background: `#0B0F14`
- Panel: `#101622`
- Texto: Branco
- Accent: `#22D3EE`

### Light
- Background: `#ffffff`
- Panel: `#f6f7fb`
- Texto: Preto
- Accent: `#22D3EE`

### Sistema
- Segue preferência do OS
- Atualiza automaticamente

## 🔧 Configuração

### Tailwind CSS
O projeto usa tokens customizados definidos em `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      bg: "#0B0F14",
      panel: "#101622",
      muted: "#7A8699",
      accent: "#22D3EE",
    },
    // ... outros tokens
  }
}
```

### MSW
Mock Service Worker configurado para desenvolvimento:

```js
// src/mocks/handlers.ts
export const handlers = [
  http.get('/api/dashboard/kpis', () => {
    return HttpResponse.json({ data: mockData })
  }),
  // ... outros handlers
]
```

### PWA
Configuração básica de PWA com Vite Plugin PWA:

```js
// vite.config.ts
VitePWA({
  registerType: 'autoUpdate',
  manifest: {
    name: 'Modern React UI',
    // ... configurações do manifest
  }
})
```

## 🚀 Deploy

### Vercel
1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente se necessário
3. Deploy automático a cada push

### GitHub Pages
```bash
npm run deploy:gh
```

## 📱 Acessibilidade

- **ARIA labels** em todos os componentes interativos
- **Focus management** com skip links
- **Keyboard navigation** completa
- **Screen reader** friendly
- **High contrast** support
- **Reduced motion** respect

## ⚡ Performance

- **Code splitting** com lazy loading
- **Tree shaking** automático
- **Bundle optimization** com Vite
- **Image optimization** com lazy loading
- **Service worker** para cache
- **Critical CSS** inlining

## 🧪 Testes

```bash
# Executar todos os testes
npm run test

# Executar testes em modo watch
npm run test:watch

# Coverage
npm run test:coverage
```

## 📝 Convenções

### Nomenclatura
- **Componentes**: PascalCase (`Button`, `Sidebar`)
- **Arquivos**: kebab-case (`user-profile.tsx`)
- **Hooks**: camelCase com prefixo `use` (`useTheme`)
- **Constantes**: UPPER_SNAKE_CASE (`API_BASE_URL`)

### Estrutura de Componentes
```tsx
// 1. Imports
// 2. Types/Interfaces
// 3. Component
// 4. Default export
```

### Commits
- `feat:` nova funcionalidade
- `fix:` correção de bug
- `docs:` documentação
- `style:` formatação
- `refactor:` refatoração
- `test:` testes
- `chore:` manutenção

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'feat: adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## Documentação

- [React](https://reactjs.org/) - Biblioteca de UI
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Radix UI](https://www.radix-ui.com/) - Componentes acessíveis
- [Framer Motion](https://www.framer.com/motion/) - Animações
- [Recharts](https://recharts.org/) - Gráficos
- [Zustand](https://zustand-demo.pmnd.rs/) - Estado global

  Guilherme Santos Gomes
