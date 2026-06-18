import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FileText, 
  Clock, 
  CheckCircle, 
  Settings,
  Bot,
  BarChart3,
  Users,
  Home
} from 'lucide-react'
import { cn } from '../../lib/utils'

// Расширенный список разделов для полноценного мониторинга ЖКХ
const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Панель управления', end: true },
  { to: '/admin/pending', icon: Clock, label: 'Ожидают проверки' },
  { to: '/admin/approved', icon: CheckCircle, label: 'Опубликовано' },
  { to: '/admin/analytics', icon: BarChart3, label: 'Аналитика сбоев' },
  { to: '/admin/users', icon: Users, label: 'Диспетчеры и службы' },
  { to: '/admin/settings', icon: Settings, label: 'Конфигурация ядра' },
]

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-card border-r border-border min-h-screen flex flex-col transition-colors duration-200 font-mono">
      
      {/* Блок Логотипа */}
      <div className="p-4 border-b border-border h-16 flex items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-foreground text-background flex items-center justify-center font-sans font-black text-lg rounded-sm">
            E
          </div>
          <div className="flex flex-col">
            <h1 className="font-sans font-black text-xs tracking-wider text-foreground uppercase">
              E-KNOT CORE
            </h1>
            <p className="text-[9px] text-muted-foreground uppercase tracking-tight -mt-0.5">
              Control Console
            </p>
          </div>
        </div>
      </div>

      {/* Навигационная лента */}
      <nav className="flex-1 p-3 space-y-4">
        <div>
          <span className="px-3 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest block mb-2">
            Навигация
          </span>
          <ul className="space-y-0.5">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2 text-xs font-bold transition-all border rounded-sm',
                      isActive
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'text-muted-foreground border-transparent hover:bg-muted/50 hover:text-foreground hover:border-border'
                    )
                  }
                >
                  <item.icon className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="font-mono text-balance">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Индикатор статуса e-Knot AI (Нейро-журналист) */}
        <div className="p-3 bg-muted/30 border border-border rounded-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-foreground/20" />
          
          <div className="flex items-center gap-2 mb-1.5">
            <Bot className="w-4 h-4 text-muted-foreground" />
            <span className="text-[11px] font-bold text-foreground uppercase tracking-tight">
              AI Journalist
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Строгий квадратный мигающий индикатор вместо круглого */}
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-none animate-pulse shrink-0" />
            <span className="text-[10px] text-muted-foreground leading-tight">
              Спектр: Активен. Мониторинг датчиков и СМИ 24/7
            </span>
          </div>
        </div>
      </nav>

      {/* Возврат на публичную часть сайта */}
      <div className="p-3 border-t border-border">
        <NavLink
          to="/"
          className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-muted-foreground hover:text-foreground border border-transparent hover:border-border rounded-sm transition-all"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Выйти из консоли</span>
        </NavLink>
      </div>
      
    </aside>
  )
}