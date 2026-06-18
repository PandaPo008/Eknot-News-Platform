import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Edit,
  ExternalLink,
  Clock,
  MapPin
} from 'lucide-react'
import AdminSidebar from '../../components/admin/AdminSidebar'
import AdminHeader from '../../components/admin/AdminHeader'
import { getArticleById, getCategoryById, pendingArticles } from '../../data/news-data'
import { formatRelativeDate, formatFullDate } from '../../lib/format-date'
import { cn } from '../../lib/utils'

const priorityStyles = {
  high: { bg: 'bg-urgent/10', text: 'text-urgent', border: 'border-urgent/30' },
  medium: { bg: 'bg-warning/10', text: 'text-warning', border: 'border-warning/30' },
  low: { bg: 'bg-success/10', text: 'text-success', border: 'border-success/30' },
}

export default function AdminReview() {
  const { id } = useParams()
  const navigate = useNavigate()
  const article = pendingArticles.find(a => a.id === id) || getArticleById(id)
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(article?.title || '')
  const [editedExcerpt, setEditedExcerpt] = useState(article?.excerpt || '')

  if (!article) {
    return (
      <div className="flex min-h-screen bg-muted/30">
        <AdminSidebar />
        <div className="flex-1 flex flex-col">
          <AdminHeader title="Article Not Found" />
          <main className="flex-1 p-6 flex items-center justify-center">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">The article you&apos;re looking for doesn&apos;t exist.</p>
              <Link to="/admin/pending" className="text-primary hover:underline">
                Back to Pending
              </Link>
            </div>
          </main>
        </div>
      </div>
    )
  }

  const category = getCategoryById(article.category)
  const priority = priorityStyles[article.priority || 'low']

  const handleApprove = () => {
    alert('Article approved! (Demo only)')
    navigate('/admin/pending')
  }

  const handleReject = () => {
    alert('Article rejected! (Demo only)')
    navigate('/admin/pending')
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <AdminSidebar />
      
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Review Article" />
        
        <main className="flex-1 p-6 overflow-auto">
          {/* Back link */}
          <Link
            to="/admin/pending"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Pending
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Article Preview */}
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <h2 className="font-semibold text-foreground">Article Preview</h2>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                    {isEditing ? 'Preview' : 'Edit'}
                  </button>
                </div>
                
                <div className="p-6">
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {article.priority && (
                      <span className={cn('px-3 py-1 text-xs font-medium rounded-full', priority.bg, priority.text)}>
                        {article.priority.charAt(0).toUpperCase() + article.priority.slice(1)} Priority
                      </span>
                    )}
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-muted text-foreground">
                      {category?.label}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5" />
                      {article.district}
                    </span>
                  </div>

                  {/* Title */}
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedTitle}
                      onChange={(e) => setEditedTitle(e.target.value)}
                      className="w-full text-2xl font-serif font-bold text-foreground mb-4 p-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  ) : (
                    <h1 className="text-2xl font-serif font-bold text-foreground mb-4">{editedTitle}</h1>
                  )}

                  {/* Excerpt */}
                  {isEditing ? (
                    <textarea
                      value={editedExcerpt}
                      onChange={(e) => setEditedExcerpt(e.target.value)}
                      rows={4}
                      className="w-full text-muted-foreground p-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  ) : (
                    <p className="text-muted-foreground">{editedExcerpt}</p>
                  )}

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-4 pt-4 border-t border-border">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {formatRelativeDate(article.createdAt || article.publishedAt)}
                    </span>
                    <span>Source: {article.source}</span>
                  </div>
                </div>
              </div>

              {/* Priority Warning */}
              {article.priority === 'high' && (
                <div className="bg-urgent/5 border border-urgent/20 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-urgent flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-urgent mb-1">High Priority Content</h3>
                      <p className="text-sm text-foreground">
                        This article has been flagged as high priority and should be reviewed immediately.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* AI Confidence */}
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold text-foreground">AI Confidence Score</h3>
                </div>
                
                <div className="text-center mb-4">
                  <div className={cn(
                    'text-5xl font-bold',
                    article.aiConfidence >= 90 ? 'text-success' : 
                    article.aiConfidence >= 80 ? 'text-warning' : 'text-urgent'
                  )}>
                    {article.aiConfidence}%
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden mt-2">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all duration-500',
                        article.aiConfidence >= 90 ? 'bg-success' : 
                        article.aiConfidence >= 80 ? 'bg-warning' : 'bg-urgent'
                      )}
                      style={{ width: `${article.aiConfidence}%` }}
                    />
                  </div>
                </div>

                {article.aiConfidenceBreakdown && (
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Accuracy</span>
                        <span className="font-medium text-foreground">{article.aiConfidenceBreakdown.accuracy}%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-accent rounded-full" style={{ width: `${article.aiConfidenceBreakdown.accuracy}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Reliability</span>
                        <span className="font-medium text-foreground">{article.aiConfidenceBreakdown.reliability}%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-accent rounded-full" style={{ width: `${article.aiConfidenceBreakdown.reliability}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Grammar</span>
                        <span className="font-medium text-foreground">{article.aiConfidenceBreakdown.grammar}%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-accent rounded-full" style={{ width: `${article.aiConfidenceBreakdown.grammar}%` }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Source Info */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-semibold text-foreground mb-3">Source Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Source</span>
                    <span className="font-medium text-foreground">{article.source}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Category</span>
                    <span className="font-medium text-foreground">{category?.label}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">District</span>
                    <span className="font-medium text-foreground">{article.district}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-semibold text-foreground mb-4">Actions</h3>
                <div className="space-y-2">
                  <button
                    onClick={handleApprove}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-success text-white rounded-lg hover:bg-success/90 transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Approve & Publish
                  </button>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                    Edit Before Publishing
                  </button>
                  <button
                    onClick={handleReject}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-urgent/10 text-urgent rounded-lg hover:bg-urgent/20 transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                    Reject Article
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
