import { useState, useEffect } from 'react'
import { Bell, Search, User, Sun, Moon, Globe } from 'lucide-react'

export default function AdminHeader({ title }) {
  // Логика темы (синхронизирована с основным сайтом)
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark')
    }
    return false
  })

  // Переключатель языка (заглушка i18n для консоли)
  const [currentLang, setCurrentLang] = useState('RU')

  useEffect(() => {
    const root = window.document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [isDark])

  const toggleLanguage = () => {
    setCurrentLang((prev) => (prev === 'RU' ? 'KK' : prev === 'KK' ? 'EN' : 'RU'))
  }

  return (
    <header className="h-16 bg-card border-b border-border px-6 flex items-center justify-between transition-colors duration-200">
      
      {/* Заголовок текущего раздела админки */}
      <div className="flex items-center gap-3">
        <h1 className="font-sans font-black text-lg text-foreground uppercase tracking-tight">
          {title}
        </h1>
        <span className="font-mono text-[9px] bg-muted px-1.5 py-0.5 text-muted-foreground border border-border uppercase rounded-sm">
          Console Mode
        </span>
      </div>
      
      {/* Правая панель управления */}
      <div className="flex items-center gap-2">
        
        {/* Поиск по репортам и инцидентам */}
        <div className="relative hidden md:block mr-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
          <input
            type="text"
            placeholder="Поиск по ID инцидента, адресу..."
            className="w-64 pl-9 pr-4 py-1.5 text-xs font-mono border border-border rounded-sm bg-muted/30 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-foreground/20 focus:border-foreground/40 transition-all"
          />
        </div>

        {/* 1. СМЕНА ЯЗЫКА В КОНСОЛИ */}
        <button
          onClick={toggleLanguage}
          className="h-8 px-2 flex items-center gap-1 font-mono text-[11px] font-bold text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-transparent hover:border-border rounded-sm transition-all"
          title="Сменить язык консоли"
        >
          <Globe className="w-3.5 h-3.5 opacity-70" />
          <span>{currentLang}</span>
        </button>

        {/* 2. СМЕНА ТЕМЫ (Интегрировано) */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-transparent hover:border-border rounded-sm transition-all"
          title={isDark ? 'Светлая тема' : 'Темная тема'}
        >
          {isDark ? (
            <Sun className="w-4 h-4 animate-in spin-in-45 duration-200" />
          ) : (
            <Moon className="w-4 h-4 animate-in spin-in-45 duration-200" />
          )}
        </button>

        {/* Разделитель */}
        <div className="w-[1px] h-4 bg-border mx-1" />

        {/* Уведомления о критических сбоях (Квадратный индикатор аварий) */}
        <button className="relative w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-sm border border-transparent hover:border-border transition-all">
          <Bell className="w-4 h-4" />
          {/* Вместо rounded-full используем строгий разрушающий системный маркер */}
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-destructive rounded-none" />
        </button>

        {/* Профиль администратора / Диспетчера */}
        <button className="flex items-center gap-2 h-8 pl-1 pr-2.5 hover:bg-muted/50 border border-transparent hover:border-border rounded-sm transition-all font-mono group">
          {/* Квадратная аватарка */}
          <div className="w-6 h-6 bg-primary text-primary-foreground flex items-center justify-center rounded-sm transition-transform group-hover:scale-105">
            <User className="w-3.5 h-3.5" />
          </div>
          <div className="hidden md:flex flex-col items-start text-left">
            <span className="text-[11px] font-bold text-foreground leading-none">SYS_ADMIN</span>
            <span className="text-[8px] text-muted-foreground tracking-wider uppercase mt-0.5">Level 3</span>
          </div>
        </button>

      </div>
    </header>
  )
}