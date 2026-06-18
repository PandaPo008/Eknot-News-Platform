import { Link } from 'react-router-dom'
import { Sparkles, TrendingUp, AlertTriangle, Clock } from 'lucide-react'
import { mockNewsArticles } from '../data/news-data'
import { formatRelativeDate } from '../lib/format-date'
import NewsCard from './NewsCard'

export default function Sidebar() {
  const trendingArticles = [...mockNewsArticles]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 4)

  const urgentAlerts = mockNewsArticles.filter(a => a.urgencyLevel === 'high').slice(0, 3)
  
  const aiVerifiedArticles = mockNewsArticles
    .filter(a => a.aiGenerated && a.aiConfidence >= 90)
    .slice(0, 3)

  return (
    <aside className="space-y-6 font-mono text-[11px]">
      
      {/* 1. URGENT ALERTS — Критические сбои */}
      {urgentAlerts.length > 0 && (
        <div className="bg-destructive/5 border border-destructive/20 p-4 animate-in fade-in duration-300">
          <div className="flex items-center gap-2 mb-3 border-b border-destructive/20 pb-2">
            <AlertTriangle className="w-3.5 h-3.5 text-destructive animate-pulse" />
            <h3 className="font-bold text-destructive uppercase tracking-[0.15em]">
              Критические сбои
            </h3>
          </div>
          <div className="space-y-2">
            {urgentAlerts.map((article) => (
              <Link
                key={article.id}
                to={`/news/${article.id}`}
                className="block p-3 bg-card border border-border hover:border-destructive/40 transition-colors"
              >
                <h4 className="text-[11px] font-bold text-foreground line-clamp-2 mb-1.5 uppercase leading-tight hover:text-destructive">
                  {article.title}
                </h4>
                <div className="flex items-center gap-2 text-[9px] text-muted-foreground uppercase">
                  <Clock className="w-3 h-3 opacity-60" />
                  {formatRelativeDate(article.publishedAt)}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 2. TRENDING — Популярное */}
      <div className="bg-card border border-border p-4">
        <div className="flex items-center gap-2 mb-4 border-b border-border pb-2">
          <TrendingUp className="w-3.5 h-3.5 text-foreground/70" />
          <h3 className="font-bold text-foreground uppercase tracking-[0.15em]">
            Популярно в регионе
          </h3>
        </div>
        <div className="space-y-3">
          {trendingArticles.map((article, index) => (
            <div key={article.id} className="flex items-start gap-2.5">
              <span className="flex-shrink-0 w-5 h-5 bg-muted border border-border flex items-center justify-center text-[9px] font-bold text-muted-foreground">
                0{index + 1}
              </span>
              <div className="flex-1 min-w-0">
                <NewsCard article={article} variant="compact" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. AI VERIFIED — Авто-Верификация */}
      <div className="bg-muted/30 border border-border p-4">
        <div className="flex items-center gap-2 mb-1.5">
          <Sparkles className="w-3.5 h-3.5 text-foreground/80" />
          <h3 className="font-bold text-foreground uppercase tracking-[0.15em]">
            Авто-Верификация
          </h3>
        </div>
        <p className="text-[10px] text-muted-foreground mb-3 uppercase leading-normal opacity-80">
          События с наивысшим индексом доверия нейросети e-Knot Core.
        </p>
        <div className="space-y-2">
          {aiVerifiedArticles.map((article) => (
            <Link
              key={article.id}
              to={`/news/${article.id}`}
              className="block p-3 bg-card border border-border hover:border-foreground/40 transition-colors"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-block w-1.5 h-1.5 bg-primary" />
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                  Индекс: {article.aiConfidence}%
                </span>
              </div>
              <h4 className="text-[11px] font-bold text-foreground line-clamp-2 uppercase leading-snug">
                {article.title}
              </h4>
            </Link>
          ))}
        </div>
      </div>

      {/* 4. NEWSLETTER SIGNUP — Консоль оповещений */}
      <div className="bg-muted border border-border p-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary" />
        
        <h3 className="font-bold text-foreground uppercase tracking-[0.15em] mb-1">
          Консоль оповещений
        </h3>
        <p className="text-[10px] text-muted-foreground mb-4 uppercase leading-normal opacity-80">
          Получайте критические сводки коммунальных сбоев на почту.
        </p>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
          <input
            type="email"
            placeholder="sysadmin@example.kz"
            className="w-full px-3 py-2 text-[10px] rounded-none bg-card text-foreground border border-border placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/50 uppercase font-mono"
          />
          <button
            type="submit"
            className="w-full px-3 py-2 text-[10px] uppercase tracking-wider font-bold bg-foreground text-background hover:bg-primary hover:text-primary-foreground transition-colors rounded-none"
          >
            Подключить поток
          </button>
        </form>
      </div>

    </aside>
  )
}