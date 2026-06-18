import { getBreakingArticles, mockNewsArticles } from '../data/news-data'
import NewsCard from './NewsCard'

export default function HeroSection() {
  const breakingArticles = getBreakingArticles()
  const featuredArticle = breakingArticles[0] || mockNewsArticles[0]
  
  const secondaryArticles = mockNewsArticles
    .filter(a => a.id !== featuredArticle.id)
    .slice(0, 2)

  return (
    <section className="mb-12">
      {/* Сетка: 2/3 под Hero, 1/3 под поток */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Главная позиция */}
        <div className="lg:col-span-2">
          <NewsCard article={featuredArticle} variant="hero" />
        </div>

        {/* Боковая панель: "Сводка событий" */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="font-mono font-black text-[10px] uppercase tracking-[0.2em] text-foreground">
              Актуально сегодня
            </span>
            <div className="w-1.5 h-1.5 bg-foreground rotate-45" />
          </div>
          
          <div className="flex flex-col divide-y divide-border/40">
            {secondaryArticles.map((article) => (
              <div key={article.id} className="py-4 first:pt-0 last:pb-0">
                <NewsCard article={article} />
              </div>
            ))}
          </div>

          {/* Технический линк (выглядит как системная команда) */}
          <button className="mt-2 w-full border border-border py-2 text-[9px] font-bold uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors">
            Архив событий // 2026
          </button>
        </div>
      </div>
    </section>
  )
}