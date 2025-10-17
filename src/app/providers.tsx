import { StrictMode, useEffect, useState, createContext, useContext } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from '../App';

export type Theme = 'light' | 'dark' | 'system';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  resolved: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

function getSystemTheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || 'system');
  const [resolved, setResolved] = useState<'light' | 'dark'>(getSystemTheme());

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => setResolved(getSystemTheme());
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const actual = theme === 'system' ? resolved : theme;
    document.documentElement.dataset.theme = actual;
    if (actual === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme, resolved]);

  return <ThemeContext.Provider value={{ theme, setTheme, resolved }}>{children}</ThemeContext.Provider>;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        async lazy() {
          const mod = await import('../features/dashboard');
          return { Component: mod.DashboardPage };
        },
      },
      {
        path: 'analytics',
        async lazy() {
          const mod = await import('../features/analytics');
          return { Component: mod.AnalyticsPage };
        },
      },
      {
        path: 'gallery',
        async lazy() {
          const mod = await import('../features/gallery');
          return { Component: mod.GalleryPage };
        },
      },
      {
        path: 'forms',
        async lazy() {
          const mod = await import('../features/forms');
          return { Component: mod.FormsPage };
        },
      },
      {
        path: 'tables',
        async lazy() {
          const mod = await import('../features/tables');
          return { Component: mod.TablesPage };
        },
      },
      {
        path: 'notifications',
        async lazy() {
          const mod = await import('../features/notifications');
          return { Component: mod.NotificationsPage };
        },
      },
      {
        path: 'settings',
        async lazy() {
          const mod = await import('../features/settings');
          return { Component: mod.SettingsPage };
        },
      },
    ],
  },
]);

export function AppProviders() {
  return (
    <StrictMode>
      <ThemeProvider>
        <RouterProvider router={router} future={{ v7_startTransition: true }} />
      </ThemeProvider>
    </StrictMode>
  );
}