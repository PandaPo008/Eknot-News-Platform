import { breakingNews } from '../data/news-data'

export default function BreakingTicker() {
  const duplicatedNews = [...breakingNews, ...breakingNews, ...breakingNews]

  return (
    // Убрали overflow-hidden с родителя, чтобы тень плашки BREKING была видна
    <div className="w-full bg-destructive text-destructive-foreground border-b border-destructive-foreground/10 relative z-40">
      <div className="flex items-center w-full">
        
        {/* Фиксированная плашка BREAKING - выровнена по высоте */}
        <div className="flex-shrink-0 bg-destructive px-6 h-9 flex items-center border-r border-destructive-foreground/20 shadow-[4px_0_12px_rgba(0,0,0,0.1)]">
          <span className="font-mono font-black text-[10px] uppercase tracking-[0.2em] animate-pulse">
            Breaking
          </span>
        </div>
        
        {/* Контейнер строки с принудительным GPU-рендерингом */}
        <div className="flex-1 overflow-hidden h-9 flex items-center">
          <div 
            className="animate-ticker flex whitespace-nowrap font-mono font-bold tracking-wider"
            style={{ willChange: 'transform' }} // Важно для плавности
          >
            {duplicatedNews.map((item, index) => (
              <span 
                key={`${item.id}-${index}`} 
                className="mx-8 text-[11px] uppercase flex items-center gap-3 text-destructive-foreground/90"
              >
                {/* Строгий квадратный символ: flex-shrink-0 гарантирует, что он не сожмется */}
                <span className="w-1.5 h-1.5 bg-destructive-foreground/40 rotate-45 flex-shrink-0" />
                <span className="truncate max-w-md">{item.text}</span>
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}