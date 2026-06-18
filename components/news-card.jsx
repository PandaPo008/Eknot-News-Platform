import Link from 'next/link'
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
import { formatRelativeDate } from '@/lib/format-date'
import { getCategoryById } from '@/lib/news-data'
import { cn } from '@/lib/utils'

const categoryIcons = {
  water: Droplets,
  electricity: Zap,
  roads: Car,
  sanitation: Trash2,
  'public-safety': Shield,
  environment: TreePine,
}

const urgencyStyles = {
  high: 'bg-urgent/10 text-urgent border-urgent/30',
  medium: 'bg-warning/10 text-warning border-warning/30',
  low: 'bg-success/10 text-success border-success/30',
}

export function NewsCard({ article, variant = 'default' }) {
  const category = getCategoryById(article.category)
  const CategoryIcon = categoryIcons[article.category]

  if (variant === 'hero') {
    return (
      <Link href={`/news/${article.id}`} className="group block">
        <article className="relative overflow-hidden rounded-xl bg-card border border-border news-card-hover">
          <div className="aspect-[16/9] md:aspect-[21/9] relative overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {article.isBreaking && (
                <span className="px-3 py-1 bg-urgent text-white text-xs font-bold uppercase rounded-full urgency-pulse">
                  Breaking
                </span>
              )}
              {article.aiGenerated && (
                <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full flex items-center gap-1 ai-verified">
                  <Sparkles className="w-3 h-3" />
                  AI Verified {article.aiConfidence}%
                </span>
              )}
            </div>

            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className={cn('flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium bg-white/20 text-white')}>
                  {CategoryIcon && <CategoryIcon className="w-3.5 h-3.5" />}
                  {category?.label}
                </span>
                <span className="flex items-center gap-1 text-white/80 text-xs">
                  <MapPin className="w-3 h-3" />
                  {article.district}
                </span>
              </div>
              
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight mb-3 text-balance">
                {article.title}
              </h2>
              
              <p className="text-white/80 text-sm md:text-base line-clamp-2 max-w-3xl mb-4">
                {article.excerpt}
              </p>
              
              <div className="flex items-center gap-4 text-white/60 text-xs">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {formatRelativeDate(article.publishedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  {article.views?.toLocaleString()} views
                </span>
                {article.affectedResidents && (
                  <span className="hidden sm:flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {article.affectedResidents.toLocaleString()} affected
                  </span>
                )}
              </div>
            </div>
          </div>
        </article>
      </Link>
    )
  }

  if (variant === 'compact') {
    return (
      <Link href={`/news/${article.id}`} className="group block">
        <article className="flex gap-3 py-3 border-b border-border last:border-0 hover:bg-muted/50 -mx-2 px-2 rounded-lg transition-colors">
          <div className="flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {CategoryIcon && <CategoryIcon className={cn('w-3 h-3', category?.color)} />}
              <span className="text-xs text-muted-foreground">{formatRelativeDate(article.publishedAt)}</span>
            </div>
            <h3 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {article.title}
            </h3>
          </div>
        </article>
      </Link>
    )
  }

  // Default card
  return (
    <Link href={`/news/${article.id}`} className="group block">
      <article className="bg-card rounded-xl border border-border overflow-hidden news-card-hover h-full flex flex-col">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {article.isBreaking && (
              <span className="px-2 py-0.5 bg-urgent text-white text-xs font-bold uppercase rounded-full">
                Breaking
              </span>
            )}
            {article.urgencyLevel && (
              <span className={cn('px-2 py-0.5 text-xs font-medium rounded-full border', urgencyStyles[article.urgencyLevel])}>
                {article.urgencyLevel === 'high' ? 'Urgent' : article.urgencyLevel === 'medium' ? 'Important' : 'Info'}
              </span>
            )}
          </div>

          {article.aiGenerated && (
            <div className="absolute top-3 right-3">
              <span className="px-2 py-0.5 bg-accent/90 text-accent-foreground text-xs font-medium rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {article.aiConfidence}%
              </span>
            </div>
          )}
        </div>
        
        <div className="flex-1 p-4 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn('flex items-center gap-1 text-xs font-medium', category?.color)}>
              {CategoryIcon && <CategoryIcon className="w-3.5 h-3.5" />}
              {category?.label}
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">{article.district}</span>
          </div>
          
          <h3 className="font-serif text-lg font-semibold text-foreground leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3 flex-1">
            {article.excerpt}
          </p>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {formatRelativeDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {article.views?.toLocaleString()}
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
