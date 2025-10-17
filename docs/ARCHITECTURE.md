# Arquitetura do Projeto

## Visão Geral

O Modern React UI é uma aplicação SPA (Single Page Application) construída com React 18, TypeScript e Vite, seguindo princípios de arquitetura limpa e componentes reutilizáveis.

## Diagrama de Componentes

```mermaid
graph TB
    A[App] --> B[ThemeProvider]
    A --> C[RouterProvider]
    A --> D[Sidebar]
    A --> E[Topbar]
    A --> F[CommandPalette]
    A --> G[Outlet]
    
    B --> H[ThemeContext]
    C --> I[BrowserRouter]
    
    D --> J[SidebarItem]
    E --> K[SearchInput]
    E --> L[ThemeToggle]
    F --> M[CommandList]
    
    G --> N[DashboardPage]
    G --> O[AnalyticsPage]
    G --> P[GalleryPage]
    G --> Q[FormsPage]
    G --> R[TablesPage]
    G --> S[NotificationsPage]
    G --> T[SettingsPage]
    
    N --> U[KPICard]
    N --> V[ActivityList]
    O --> W[ChartContainer]
    P --> X[ImageGrid]
    Q --> Y[FormStepper]
    R --> Z[DataTable]
    S --> AA[SettingsTabs]
```

## Fluxo de Dados

```mermaid
graph LR
    A[User Action] --> B[Component]
    B --> C[Zustand Store]
    B --> D[React Hook Form]
    B --> E[API Call]
    E --> F[MSW Handler]
    F --> G[Mock Data]
    G --> H[Component State]
    H --> I[UI Update]
    
    C --> J[LocalStorage]
    D --> K[Zod Validation]
```

## Estrutura de Pastas Detalhada

```
src/
├── app/                          # Camada de aplicação
│   └── providers.tsx            # Providers globais (tema, roteamento)
├── components/                   # Componentes reutilizáveis
│   ├── ui/                      # Componentes base do design system
│   │   ├── button.tsx          # Botão base
│   │   ├── input.tsx           # Input base
│   │   └── ...
│   └── layout/                  # Componentes de layout
│       ├── Sidebar.tsx         # Barra lateral
│       ├── Topbar.tsx          # Barra superior
│       └── CommandPalette.tsx  # Paleta de comandos
├── features/                    # Features/páginas da aplicação
│   ├── dashboard/              # Dashboard principal
│   ├── analytics/              # Página de analytics
│   ├── gallery/                # Galeria de imagens
│   ├── forms/                  # Formulários
│   ├── tables/                 # Tabelas de dados
│   ├── notifications/          # Sistema de notificações
│   └── settings/               # Configurações
├── lib/                        # Utilitários e configurações
│   ├── store.ts               # Store Zustand
│   ├── cn.ts                  # Utilitário de classes
│   └── hooks/                 # Hooks customizados
├── mocks/                      # Mock Service Worker
│   ├── handlers.ts            # Handlers de API
│   └── browser.ts             # Setup do MSW
├── styles/                     # Estilos globais
│   ├── globals.css            # Estilos base
│   └── themes.css             # Variáveis de tema
└── assets/                     # Recursos estáticos
    ├── images/                # Imagens
    └── icons/                 # Ícones
```

## Padrões de Design

### 1. Component Composition
```tsx
// Componente composto
<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
  </CardHeader>
  <CardContent>
    <CardDescription>Descrição</CardDescription>
  </CardContent>
</Card>
```

### 2. Custom Hooks
```tsx
// Hook para tema
const { theme, setTheme, resolved } = useTheme()

// Hook para store
const { sidebarCollapsed, toggleSidebar } = useAppStore()
```

### 3. Render Props / Children Pattern
```tsx
<MotionDiv>
  {({ isHovered }) => (
    <div className={isHovered ? 'scale-105' : 'scale-100'}>
      Conteúdo
    </div>
  )}
</MotionDiv>
```

### 4. Compound Components
```tsx
<CommandPalette>
  <CommandPalette.Input />
  <CommandPalette.List>
    <CommandPalette.Item />
  </CommandPalette.List>
</CommandPalette>
```

## Gerenciamento de Estado

### Zustand Store
```tsx
interface AppState {
  // UI State
  sidebarCollapsed: boolean
  commandPaletteOpen: boolean
  
  // Data State
  notifications: Notification[]
  user: User | null
  
  // Actions
  toggleSidebar: () => void
  addNotification: (notification: Notification) => void
}
```

### Local State
- **useState** para estado local simples
- **useReducer** para estado complexo
- **useForm** para formulários
- **useQuery** para dados assíncronos (futuro)

## Roteamento

### Estrutura de Rotas
```tsx
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, lazy: () => import('./features/dashboard') },
      { path: 'analytics', lazy: () => import('./features/analytics') },
      { path: 'gallery', lazy: () => import('./features/gallery') },
      // ... outras rotas
    ]
  }
])
```

### Lazy Loading
- Todas as páginas são carregadas sob demanda
- Reduz o bundle inicial
- Melhora performance de carregamento

## Styling Strategy

### Tailwind CSS
- **Utility-first** approach
- **Design tokens** customizados
- **Responsive design** mobile-first
- **Dark mode** com CSS variables

### CSS Architecture
```css
/* 1. Reset/Normalize */
@tailwind base;

/* 2. Component styles */
@tailwind components;

/* 3. Utilities */
@tailwind utilities;

/* 4. Custom utilities */
@layer utilities {
  .glass {
    @apply bg-white/5 backdrop-blur-md;
  }
}
```

## Performance

### Code Splitting
- **Route-based splitting** com lazy loading
- **Component-based splitting** para componentes pesados
- **Dynamic imports** para bibliotecas grandes

### Bundle Optimization
- **Tree shaking** automático
- **Dead code elimination**
- **Minification** e compressão
- **Asset optimization**

### Runtime Performance
- **React.memo** para componentes puros
- **useMemo/useCallback** para cálculos pesados
- **Virtual scrolling** para listas grandes
- **Image lazy loading**

## Acessibilidade

### ARIA
- **aria-label** em elementos interativos
- **aria-expanded** para elementos colapsáveis
- **aria-selected** para elementos selecionáveis
- **role** attributes apropriados

### Keyboard Navigation
- **Tab order** lógico
- **Focus management** em modais
- **Keyboard shortcuts** (Ctrl+K)
- **Skip links** para navegação rápida

### Screen Reader Support
- **Semantic HTML** apropriado
- **Alt text** em imagens
- **Live regions** para updates dinâmicos
- **Screen reader announcements**

## Testes

### Estratégia de Testes
- **Unit tests** para utilitários e hooks
- **Component tests** para componentes isolados
- **Integration tests** para fluxos completos
- **E2E tests** para cenários críticos

### Ferramentas
- **Vitest** para testes unitários
- **Testing Library** para testes de componentes
- **MSW** para mock de APIs
- **Playwright** para E2E (futuro)

## Deploy e CI/CD

### Build Process
1. **Type checking** com TypeScript
2. **Linting** com ESLint
3. **Formatting** com Prettier
4. **Testing** com Vitest
5. **Building** com Vite
6. **Deploy** para Vercel/GitHub Pages

### Environment Variables
```env
VITE_API_BASE_URL=https://api.example.com
VITE_APP_VERSION=1.0.0
VITE_APP_ENV=production
```

## Monitoramento

### Error Tracking
- **Error boundaries** para captura de erros
- **Console logging** para desenvolvimento
- **Error reporting** para produção (futuro)

### Performance Monitoring
- **Web Vitals** tracking
- **Bundle size** monitoring
- **Load time** metrics
- **User interaction** tracking

## Segurança

### Client-side Security
- **XSS protection** com sanitização
- **CSRF protection** com tokens
- **Content Security Policy** headers
- **Input validation** com Zod

### Data Protection
- **Sensitive data** não exposta no client
- **API keys** em variáveis de ambiente
- **User data** criptografado
- **GDPR compliance** (futuro)

## Escalabilidade

### Code Organization
- **Feature-based** structure
- **Shared components** reutilizáveis
- **Custom hooks** para lógica compartilhada
- **Type definitions** centralizadas

### Performance Scaling
- **Virtual scrolling** para listas grandes
- **Pagination** para dados grandes
- **Caching** estratégico
- **CDN** para assets estáticos

### Team Scaling
- **Conventions** bem definidas
- **Documentation** completa
- **Code reviews** obrigatórios
- **Automated testing** em CI/CD
