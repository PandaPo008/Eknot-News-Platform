import { Link } from 'react-router-dom'
import { Sparkles, AlertTriangle } from 'lucide-react'
import { formatRelativeDate } from '../../lib/format-date'
import { getCategoryById } from '../../data/news-data'
import { cn } from '../../lib/utils'

// Семантические стили приоритетов (строгие, без скруглений)
const priorityStyles = {
  high: 'border-destructive text-destructive bg-destructive/5',
  medium: 'border-amber-500 text-amber-500 bg-amber-500/5',
  low: 'border-emerald-500 text-emerald-500 bg-emerald-500/5',
}

export default function AIReviewCard({ article }) {
  const category = getCategoryById(article.category)
  const priorityClass = priorityStyles[article.priority] || priorityStyles.low

  return (
    <div className={cn(
      'bg-card border p-4 transition-all hover:border-foreground/20 font-mono',
      article.priority === 'high' ? 'border-destructive/50' : 'border-border'
    )}>
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          {article.priority === 'high' && <AlertTriangle className="w-3.5 h-3.5 text-destructive" />}
          <span className={cn('px-1.5 py-0.5 text-[9px] font-bold uppercase border rounded-sm', priorityClass)}>
            {article.priority}
          </span>
          <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{category?.label}</span>
        </div>
        
        <div className="flex items-center gap-1.5 bg-muted/30 px-2 py-1 rounded-sm border border-border">
          <Sparkles className="w-3 h-3 text-muted-foreground" />
          <span className={cn(
            'text-[11px] font-black',
            article.aiConfidence >= 90 ? 'text-emerald-500' : 
            article.aiConfidence >= 80 ? 'text-amber-500' : 'text-destructive'
          )}>
            {article.aiConfidence}%
          </span>
        </div>
      </div>

      {/* Content */}
      <h3 className="font-bold text-sm text-foreground mb-2 leading-tight uppercase tracking-tight line-clamp-2">
        {article.title}
      </h3>
      <p className="text-[11px] text-muted-foreground mb-4 leading-relaxed line-clamp-3">
        {article.excerpt}
      </p>

      {/* Breakdown (Цифровой мониторинг) */}
      {article.aiConfidenceBreakdown && (
        <div className="grid grid-cols-3 gap-1 mb-4">
          {Object.entries(article.aiConfidenceBreakdown).map(([key, value]) => (
            <div key={key} className="bg-muted/30 border border-border/50 p-1.5 text-center">
              <p className="text-[8px] text-muted-foreground uppercase">{key}</p>
              <p className="text-[11px] font-bold text-foreground">{value}%</p>
            </div>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 pt-2 border-t border-border">
        <Link
          to={`/admin/review/${article.id}`}
          className="flex-1 py-2 text-[10px] font-bold text-center border border-foreground bg-foreground text-background hover:bg-transparent hover:text-foreground transition-all"
        >
          REVIEW
        </Link>
        <button className="px-2 py-2 text-[10px] font-bold border border-emerald-500/50 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all">
          APPROVE
        </button>
        <button className="px-2 py-2 text-[10px] font-bold border border-destructive/50 text-destructive hover:bg-destructive hover:text-white transition-all">
          REJECT
        </button>
      </div>
    </div>
  )
}