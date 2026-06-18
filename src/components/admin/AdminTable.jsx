import { Link } from 'react-router-dom'
import { Eye, CheckCircle, XCircle, Sparkles } from 'lucide-react'
import { pendingArticles, getCategoryById } from '../../data/news-data'
import { formatRelativeDate } from '../../lib/format-date'
import { cn } from '../../lib/utils'

// Семантические стили приоритетов (без скруглений)
const priorityStyles = {
  high: 'border-destructive/30 text-destructive bg-destructive/5',
  medium: 'border-amber-500/30 text-amber-500 bg-amber-500/5',
  low: 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5',
}

export default function AdminTable() {
  return (
    <div className="bg-card border border-border rounded-sm overflow-hidden font-mono">
      {/* Шапка таблицы */}
      <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-muted/20">
        <h3 className="font-bold text-xs uppercase tracking-widest text-foreground">
          Очередь обработки инцидентов
        </h3>
        <span className="text-[10px] font-bold text-muted-foreground px-2 py-0.5 border border-border rounded-sm">
          {pendingArticles.length} В ОЧЕРЕДИ
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left font-bold text-muted-foreground uppercase px-4 py-3">Инцидент</th>
              <th className="text-left font-bold text-muted-foreground uppercase px-4 py-3">Категория</th>
              <th className="text-left font-bold text-muted-foreground uppercase px-4 py-3">AI Score</th>
              <th className="text-left font-bold text-muted-foreground uppercase px-4 py-3">Приоритет</th>
              <th className="text-left font-bold text-muted-foreground uppercase px-4 py-3">Создано</th>
              <th className="text-right font-bold text-muted-foreground uppercase px-4 py-3">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {pendingArticles.map((article) => {
              const category = getCategoryById(article.category)
              
              return (
                <tr key={article.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-0.5">
                      <p className="font-bold text-foreground line-clamp-1">{article.title}</p>
                      <p className="text-[10px] text-muted-foreground line-clamp-1">{article.excerpt}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-foreground">{category?.label}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 font-bold">
                      <Sparkles className="w-3 h-3 text-muted-foreground" />
                      <span className={cn(
                        article.aiConfidence >= 90 ? 'text-emerald-500' : 
                        article.aiConfidence >= 80 ? 'text-amber-500' : 'text-destructive'
                      )}>
                        {article.aiConfidence}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('px-1.5 py-0.5 border font-bold uppercase text-[9px]', priorityStyles[article.priority])}>
                      {article.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {formatRelativeDate(article.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link to={`/admin/review/${article.id}`} className="p-1 text-muted-foreground hover:text-foreground">
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                      <button className="p-1 text-emerald-500 hover:bg-emerald-500/10">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1 text-destructive hover:bg-destructive/10">
                        <XCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}