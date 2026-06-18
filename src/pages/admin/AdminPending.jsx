import AdminSidebar from '../../components/admin/AdminSidebar'
import AdminHeader from '../../components/admin/AdminHeader'
import AIReviewCard from '../../components/admin/AIReviewCard'
import { pendingArticles } from '../../data/news-data'
import { Filter } from 'lucide-react'

export default function AdminPending() {
  const highPriority = pendingArticles.filter(a => a.priority === 'high')
  const mediumPriority = pendingArticles.filter(a => a.priority === 'medium')
  const lowPriority = pendingArticles.filter(a => a.priority === 'low')

  return (
    <div className="flex min-h-screen bg-muted/30">
      <AdminSidebar />
      
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Pending Review" />
        
        <main className="flex-1 p-6 overflow-auto">
          {/* Filters */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{pendingArticles.length} articles pending review</span>
            </div>
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium bg-card border border-border rounded-lg hover:bg-muted transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* High Priority */}
          {highPriority.length > 0 && (
            <section className="mb-8">
              <h2 className="text-lg font-semibold text-urgent mb-4 flex items-center gap-2">
                High Priority
                <span className="px-2 py-0.5 text-xs bg-urgent/10 text-urgent rounded-full">{highPriority.length}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {highPriority.map((article) => (
                  <AIReviewCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}

          {/* Medium Priority */}
          {mediumPriority.length > 0 && (
            <section className="mb-8">
              <h2 className="text-lg font-semibold text-warning mb-4 flex items-center gap-2">
                Medium Priority
                <span className="px-2 py-0.5 text-xs bg-warning/10 text-warning rounded-full">{mediumPriority.length}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mediumPriority.map((article) => (
                  <AIReviewCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}

          {/* Low Priority */}
          {lowPriority.length > 0 && (
            <section className="mb-8">
              <h2 className="text-lg font-semibold text-success mb-4 flex items-center gap-2">
                Low Priority
                <span className="px-2 py-0.5 text-xs bg-success/10 text-success rounded-full">{lowPriority.length}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lowPriority.map((article) => (
                  <AIReviewCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
