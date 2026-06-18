import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  Clock, 
  Eye, 
  Share2, 
  MapPin, 
  ExternalLink,
  Sparkles,
  AlertTriangle,
  CheckCircle,
  Droplets,
  Zap,
  Car,
  Trash2,
  Shield,
  TreePine
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import NewsCard from '../components/NewsCard'
import { getArticleById, mockNewsArticles, getCategoryById } from '../data/news-data'
import { formatFullDate, formatRelativeDate } from '../lib/format-date'
import { cn } from '../lib/utils'

const categoryIcons = {
  water: Droplets,
  electricity: Zap,
  roads: Car,
  sanitation: Trash2,
  'public-safety': Shield,
  environment: TreePine,
}

const urgencyStyles = {
  high: { bg: 'bg-urgent/10', text: 'text-urgent', border: 'border-urgent/30' },
  medium: { bg: 'bg-warning/10', text: 'text-warning', border: 'border-warning/30' },
  low: { bg: 'bg-success/10', text: 'text-success', border: 'border-success/30' },
}

export default function NewsArticlePage() {
  const { id } = useParams()
  const article = getArticleById(id)

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-6">The article you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const category = getCategoryById(article.category)
  const CategoryIcon = categoryIcons[article.category]
  const relatedArticles = mockNewsArticles
    .filter(a => a.id !== article.id && a.category === article.category)
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to News
        </Link>

        {/* Article Header */}
        <article>
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {article.isBreaking && (
              <span className="px-3 py-1 bg-urgent text-white text-xs font-bold uppercase rounded-full">
                Breaking
              </span>
            )}
            {article.urgencyLevel && (
              <span className={cn(
                'px-3 py-1 text-xs font-medium rounded-full border',
                urgencyStyles[article.urgencyLevel].bg,
                urgencyStyles[article.urgencyLevel].text,
                urgencyStyles[article.urgencyLevel].border
              )}>
                {article.urgencyLevel === 'high' ? 'Urgent' : article.urgencyLevel === 'medium' ? 'Important' : 'Info'}
              </span>
            )}
            <span className={cn('flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-muted', category?.color)}>
              {CategoryIcon && <CategoryIcon className="w-3.5 h-3.5" />}
              {category?.label}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              {article.district}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4 text-balance">
            {article.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {formatFullDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {article.views?.toLocaleString()} views
            </span>
            <button className="flex items-center gap-1 hover:text-foreground transition-colors">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-8">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* AI Confidence Card */}
          {article.aiGenerated && (
            <div className="bg-accent/5 border border-accent/20 rounded-xl p-4 mb-8">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-accent" />
                <h3 className="font-semibold text-foreground">AI Verification Score</h3>
              </div>
              <div className="flex items-center gap-4 mb-3">
                <div className="text-4xl font-bold text-accent">{article.aiConfidence}%</div>
                <div className="flex-1">
                  <div className="h-2 bg-accent/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full transition-all duration-500"
                      style={{ width: `${article.aiConfidence}%` }}
                    />
                  </div>
                </div>
              </div>
              {article.aiConfidenceBreakdown && (
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Accuracy</p>
                    <p className="font-medium text-foreground">{article.aiConfidenceBreakdown.accuracy}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Reliability</p>
                    <p className="font-medium text-foreground">{article.aiConfidenceBreakdown.reliability}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Grammar</p>
                    <p className="font-medium text-foreground">{article.aiConfidenceBreakdown.grammar}%</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Urgent Alert */}
          {article.urgencyLevel === 'high' && (
            <div className="bg-urgent/5 border border-urgent/20 rounded-xl p-4 mb-8">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-urgent flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-urgent mb-1">Urgent Alert</h3>
                  <p className="text-sm text-foreground">
                    This is a high-priority alert affecting approximately {article.affectedResidents?.toLocaleString()} residents in {article.district}.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Article Content */}
          <div 
            className="prose prose-slate max-w-none mb-8"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Source Info */}
          <div className="bg-muted rounded-xl p-4 mb-8">
            <h3 className="font-semibold text-foreground mb-2">Source Information</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Source</p>
                <p className="font-medium text-foreground">{article.source}</p>
              </div>
              {article.sourceUrl && (
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-primary hover:underline"
                >
                  Visit Source
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </article>

        {/* Related News */}
        {relatedArticles.length > 0 && (
          <section>
            <h2 className="font-serif text-xl font-bold text-foreground mb-4">Related News</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <NewsCard key={related.id} article={related} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
