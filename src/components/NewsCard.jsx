import { Link } from 'react-router-dom'
import { 
  Droplets, 
  Zap, 
  Car, 
  Trash2, 
  Shield, 
  TreePine,
  Clock,
  Eye,
  Sparkles,
  AlertTriangle,
  MapPin
} from 'lucide-react'
import { formatRelativeDate } from '../lib/format-date'
import { getCategoryById } from '../data/news-data'
import { cn } from '../lib/utils'

const categoryIcons = {
  water: Droplets,
  electricity: Zap,
  roads: Car,
  sanitation: Trash2,
  'public-safety': Shield,
  environment: TreePine,
}

// Промышленные, плоские рамки и заливки без размытия
const urgencyStyles = {
  high: 'bg-destructive/10 text-destructive border-destructive',
  medium: 'bg-muted text-muted-foreground border-border',
  low: 'bg-muted/30 text-muted-foreground/60 border-border/40',
}

export default function NewsCard({ article, variant = 'default' }) {
  const category = getCategoryById(article.category)
  const CategoryIcon = categoryIcons[article.category]

  // ==================== 1. HERO VARIANT (ГЛАВНЫЙ БАННЕР) ====================
  if (variant === 'hero') {
    return (
      <Link to={`/news/${article.id}`} className="group block select-none">
        <article className="relative overflow-hidden rounded-none bg-card border-2 border-foreground dark:border-border p-2">
          <div className="aspect-[16/10] md:aspect-[21/9] relative overflow-hidden border border-border">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-500 md:grayscale-[40%] md:group-hover:grayscale-0 group-hover:scale-[1.01]"
            />
            {/* Контрастный жесткий оверлей для читаемости технического текста */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            
            {/* Инженерные бейджи */}
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
              {article.isBreaking && (
                <span className="px-2 py-0.5 bg-destructive text-destructive-foreground text-[10px] font-mono font-black uppercase rounded-none tracking-wider border border-destructive">
                  [ BREAKING ]
                </span>
              )}
              {article.aiGenerated && (
                <span className="px-2 py-0.5 bg-card text-foreground text-[10px] font-mono uppercase rounded-none flex items-center gap-1 border border-border font-bold">
                  <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                  AI:{article.aiConfidence}%
                </span>
              )}
            </div>

            {/* Контентный блок */}
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 z-10">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-none text-[10px] font-mono font-black uppercase bg-foreground text-background border border-foreground">
                  {CategoryIcon && <CategoryIcon className="w-3 h-3" />}
                  {category?.label}
                </span>
                <span className="flex items-center gap-1 text-foreground font-mono text-[10px] uppercase font-bold bg-muted/80 px-2 py-0.5 border border-border/40">
                  <MapPin className="w-3 h-3 text-muted-foreground" />
                  {article.district}
                </span>
              </div>
              
              <h2 className="font-sans font-black text-xl md:text-2xl lg:text-3xl text-foreground leading-none tracking-tight mb-2 group-hover:text-primary transition-colors uppercase">
                {article.title}
              </h2>
              
              <p className="text-muted-foreground text-xs line-clamp-2 max-w-3xl mb-4 font-mono">
                {article.excerpt}
              </p>
              
              <div className="flex items-center gap-4 text-muted-foreground/80 font-mono text-[10px] uppercase pt-3 border-t border-border/60">
                <span className="flex items-center gap-1 font-bold">
                  <Clock className="w-3 h-3" />
                  {formatRelativeDate(article.publishedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  LOGS: {article.views?.toLocaleString()}
                </span>
                {article.affectedResidents && (
                  <span className="sm:flex items-center gap-1 text-destructive font-black">
                    <AlertTriangle className="w-3 h-3" />
                    {article.affectedResidents.toLocaleString()} IMPACTED
                  </span>
                )}
              </div>
            </div>
          </div>
        </article>
      </Link>
    )
  }

  // ==================== 2. COMPACT VARIANT (БОКОВАЯ ЛЕНТА) ====================
  if (variant === 'compact') {
    return (
      <Link to={`/news/${article.id}`} className="group block">
        <article className="flex gap-3 py-3 border-b border-border/60 hover:bg-muted/40 transition-colors rounded-none px-2">
          <div className="flex-shrink-0 w-20 h-16 rounded-none overflow-hidden bg-muted border border-border">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover md:grayscale-[40%] md:group-hover:grayscale-0 transition-all"
            />
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <div className="flex items-center gap-1.5 mb-1 text-[10px] font-mono text-muted-foreground uppercase">
              {CategoryIcon && <CategoryIcon className="w-3 h-3 text-foreground/60" />}
              <span className="truncate font-bold text-foreground/80">{category?.label}</span>
              <span className="w-1 h-1 bg-border rounded-none inline-block" />
              <span>{formatRelativeDate(article.publishedAt)}</span>
            </div>
            <h3 className="text-xs font-black text-foreground line-clamp-2 group-hover:text-primary transition-colors leading-tight uppercase font-sans tracking-tight">
              {article.title}
            </h3>
          </div>
        </article>
      </Link>
    )
  }

  // ==================== 3. DEFAULT VARIANT (ОБЫЧНАЯ КАРТОЧКА СЕТКИ) ====================
  return (
    <Link to={`/news/${article.id}`} className="group block h-full">
      <article className="bg-card rounded-none border border-border hover:border-foreground dark:hover:border-border-hover transition-colors h-full flex flex-col p-2">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted border border-border">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01] md:grayscale-[30%] md:group-hover:grayscale-0"
          />
          
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {article.isBreaking && (
              <span className="px-1.5 py-0.5 bg-destructive text-destructive-foreground text-[9px] font-mono font-black uppercase rounded-none border border-destructive">
                CRITICAL
              </span>
            )}
            {article.urgencyLevel && (
              <span className={cn('px-1.5 py-0.5 text-[9px] font-mono font-black uppercase rounded-none border', urgencyStyles[article.urgencyLevel])}>
                {article.urgencyLevel === 'high' ? '! URGENT' : article.urgencyLevel === 'medium' ? 'WARN' : 'INFO'}
              </span>
            )}
          </div>

          {article.aiGenerated && (
            <div className="absolute top-2 right-2">
              <span className="px-1.5 py-0.5 bg-card border border-border text-foreground text-[9px] font-mono font-bold uppercase rounded-none flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-primary" />
                V:{article.aiConfidence}%
              </span>
            </div>
          )}
        </div>
        
        <div className="flex-1 pt-3 pb-1 px-1 flex flex-col">
          <div className="flex items-center gap-2 mb-1.5 font-mono text-[10px] text-muted-foreground uppercase">
            <span className="flex items-center gap-1 font-black text-foreground">
              {CategoryIcon && <CategoryIcon className="w-3 h-3" />}
              {category?.label}
            </span>
            <span className="w-1 h-1 bg-border rounded-none inline-block" />
            <span className="truncate font-medium">{article.district}</span>
          </div>
          
          <h3 className="font-sans font-black text-sm text-foreground leading-tight mb-1.5 line-clamp-2 group-hover:text-primary transition-colors uppercase tracking-tight">
            {article.title}
          </h3>
          
          <p className="text-[11px] font-mono text-muted-foreground line-clamp-2 mb-4 flex-1 leading-normal">
            {article.excerpt}
          </p>
          
          <div className="flex items-center justify-between font-mono text-[9px] uppercase text-muted-foreground/60 pt-2 border-t border-border/60">
            <span className="flex items-center gap-1 font-bold text-muted-foreground/80">
              <Clock className="w-3 h-3" />
              {formatRelativeDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              VIEWS: {article.views}
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}