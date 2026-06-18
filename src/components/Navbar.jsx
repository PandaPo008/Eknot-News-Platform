import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next' // Импортируем хук для локализации
import { 
  Menu, 
  X, 
  Search, 
  ChevronDown, 
  Droplets, 
  Zap, 
  Car, 
  Trash2, 
  Shield, 
  TreePine,
  Bell,
  User,
  Sun,
  Moon,
  Languages
} from 'lucide-react'
import { CATEGORIES, DISTRICTS } from '../data/news-data'
import { cn } from '../lib/utils'

const categoryIcons = {
  water: Droplets,
  electricity: Zap,
  roads: Car,
  sanitation: Trash2,
  'public-safety': Shield,
  environment: TreePine,
}

export default function Navbar() {
  const { t, i18n } = useTranslation() // Инициализируем переводчики
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false)
  const [districtDropdownOpen, setDistrictDropdownOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  
  // Состояние темы (по умолчанию dark для истинного инжиниринга)
  const [isDark, setIsDark] = useState(true)
  // Состояние дропдауна языков
  const [langDropdownOpen, setLangDropdownOpen] = useState(false)

  const navigate = useNavigate()

  // Получаем текущий язык из i18n для отображения в кнопке (в верхнем регистре)
  const currentLang = (i18n.language || 'RU').toUpperCase().slice(0, 2)

  // Эффект смены темы в DOM
  useEffect(() => {
    const root = window.document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [isDark])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      
      {/* Top bar — Верхняя панель управления параметрами ядра */}
      <div className="bg-muted text-muted-foreground border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-xs tracking-wide uppercase font-mono">
          <div className="flex items-center gap-4">
            <span className="font-bold text-foreground">{t('platform_title')}</span>
            <span className="text-border">|</span>
            <span className="hidden sm:inline text-muted-foreground/80">{t('sub_title')}</span>
          </div>
          
          <div className="flex items-center gap-4.5">
            {/* СЕЛЕКТОР ЯЗЫКА */}
            <div className="relative">
              <button 
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1 hover:text-foreground transition-colors font-bold"
              >
                <Languages className="w-3.5 h-3.5 opacity-80" />
                <span>[ {currentLang} ]</span>
              </button>
              
              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-20 bg-card border border-border rounded-none z-50 shadow-none text-left">
                  {['KZ', 'RU', 'EN'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        i18n.changeLanguage(lang.toLowerCase()) // Меняем язык глобально в системе
                        setLangDropdownOpen(false)
                      }}
                      className={cn(
                        "w-full px-2 py-1 text-left text-xs font-mono hover:bg-muted transition-colors uppercase block font-bold",
                        currentLang === lang ? "text-primary bg-primary/5" : "text-foreground"
                      )}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="text-border/60">|</span>

            {/* ПЕРЕКЛЮЧАТЕЛЬ ТЕМЫ */}
            <button 
              onClick={() => setIsDark(!isDark)}
              className="flex items-center gap-1 hover:text-foreground transition-colors font-bold"
              title={isDark ? "Активировать светлый терминал" : "Активировать темный терминал"}
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-primary" />
                  <span className="hidden md:inline text-[10px]">LIGHT_MODE</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-foreground" />
                  <span className="hidden md:inline text-[10px]">DARK_SYS</span>
                </>
              )}
            </button>

            <span className="text-border/60">|</span>

            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <Bell className="w-3.5 h-3.5" />
            </button>
            <Link to="/admin" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-medium">Console</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary text-primary-foreground font-mono font-black text-xl flex items-center justify-center rounded-none tracking-tighter">
              E
            </div>
            <div>
              <h1 className="font-sans font-black text-lg tracking-tight text-foreground leading-none">
                E-KNOT <span className="font-light text-muted-foreground">NEWS</span>
              </h1>
              <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mt-0.5">
                AI Verified Updates
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 font-mono text-xs uppercase tracking-wider">
            {/* Categories */}
            <div className="relative">
              <button
                onClick={() => {
                  setCategoryDropdownOpen(!categoryDropdownOpen)
                  setDistrictDropdownOpen(false)
                }}
                className="flex items-center gap-1 font-bold text-muted-foreground hover:text-foreground transition-colors"
              >
                {t('nav_categories')}
                <ChevronDown className={cn('w-3.5 h-3.5 transition-transform opacity-70', categoryDropdownOpen && 'rotate-180')} />
              </button>
              
              {categoryDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-card rounded-none border border-border py-1.5 animate-in fade-in slide-in-from-top-1 duration-100 z-50">
                  {CATEGORIES.map((category) => {
                    const Icon = categoryIcons[category.id]
                    return (
                      <button
                        key={category.id}
                        onClick={() => {
                          setCategoryDropdownOpen(false)
                          navigate(`/?category=${category.id}`)
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-xs uppercase text-foreground hover:bg-muted transition-colors text-left font-bold"
                      >
                        <Icon className={cn('w-3.5 h-3.5', category.color)} />
                        {t(`category_${category.id}`, { defaultValue: category.label })}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Districts */}
            <div className="relative">
              <button
                onClick={() => {
                  setDistrictDropdownOpen(!districtDropdownOpen)
                  setCategoryDropdownOpen(false)
                }}
                className="flex items-center gap-1 font-bold text-muted-foreground hover:text-foreground transition-colors"
              >
                {t('nav_districts')}
                <ChevronDown className={cn('w-3.5 h-3.5 transition-transform opacity-70', districtDropdownOpen && 'rotate-180')} />
              </button> 
              
              {districtDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-card rounded-none border border-border py-1.5 animate-in fade-in slide-in-from-top-1 duration-100 z-50">
                  {DISTRICTS.map((district) => (
                    <button
                      key={district}
                      onClick={() => {
                        setDistrictDropdownOpen(false)
                        navigate(`/?district=${encodeURIComponent(district)}`)
                      }}
                      className="w-full text-left px-4 py-2 text-xs uppercase text-foreground hover:bg-muted transition-colors font-bold"
                    >
                      {t(`district_${district.replace(/\s+/g, '_')}`, { defaultValue: district })}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link to="/?breaking=true" className="font-mono font-bold text-destructive hover:opacity-80 transition-opacity uppercase tracking-wider">
              {t('nav_breaking')}
            </Link>
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/60" />
              <input
                type="text"
                placeholder={t('search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-9 pr-4 py-1.5 text-xs border border-border rounded-none bg-muted/20 focus:outline-none focus:border-foreground/40 transition-colors font-mono text-foreground placeholder:text-muted-foreground/40 uppercase"
              />
            </div>
          </form>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-foreground hover:bg-muted rounded-none transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-card font-mono text-xs">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/60" />
                <input
                  type="text"
                  placeholder={t('search_placeholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs border border-border rounded-none bg-muted/20 focus:outline-none focus:border-foreground/40 text-foreground placeholder:text-muted-foreground/40 uppercase"
                />
              </div>
            </form>

            {/* Mobile Categories */}
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">{t('nav_categories')}</p>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((category) => {
                  const Icon = categoryIcons[category.id]
                  return (
                    <button
                      key={category.id}
                      onClick={() => {
                        setMobileMenuOpen(false)
                        navigate(`/?category=${category.id}`)
                      }}
                      className="flex items-center gap-2 p-2 text-xs uppercase font-bold text-foreground bg-muted/40 hover:bg-muted rounded-none transition-colors border border-border/40"
                    >
                      <Icon className={cn('w-3.5 h-3.5', category.color)} />
                      {t(`category_${category.id}`, { defaultValue: category.label })}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Mobile Districts */}
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">{t('nav_districts')}</p>
              <div className="flex flex-wrap gap-1.5">
                {DISTRICTS.map((district) => (
                  <button
                    key={district}
                    onClick={() => {
                      setMobileMenuOpen(false)
                      navigate(`/?district=${encodeURIComponent(district)}`)
                    }}
                    className="px-2.5 py-1 text-[11px] font-bold text-foreground bg-muted border border-border hover:bg-muted/80 rounded-none uppercase transition-colors"
                  >
                    {t(`district_${district.replace(/\s+/g, '_')}`, { defaultValue: district })}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}