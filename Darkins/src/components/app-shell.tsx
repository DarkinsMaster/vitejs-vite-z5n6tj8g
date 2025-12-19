import { Outlet, NavLink } from 'react-router-dom';
import {
  Moon,
  Sun,
  CalendarDays,
  LayoutDashboard,
  ListTodo,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

export function AppShell() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="font-semibold">Darkins Planner</div>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </Button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-12 gap-4 px-4 py-6">
        <aside className="col-span-3">
          <nav className="grid gap-2">
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/calendar">Calendario</NavLink>
            <NavLink to="/reminders">Promemoria</NavLink>
          </nav>
        </aside>

        <main className="col-span-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
