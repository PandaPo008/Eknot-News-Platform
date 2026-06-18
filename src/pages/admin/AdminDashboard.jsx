import AdminSidebar from '../../components/admin/AdminSidebar'
import AdminHeader from '../../components/admin/AdminHeader'
import AdminStats from '../../components/admin/AdminStats'
import AdminTable from '../../components/admin/AdminTable'
import { mockNewsArticles, pendingArticles } from '../../data/news-data'
import { formatRelativeDate } from '../../lib/format-date'
import { Bot, Activity, CheckCircle, Clock, AlertTriangle } from 'lucide-react'

export default function AdminDashboard() {
  const recentActivity = [
    { id: 1, type: 'published', title: 'Major Water Main Break...', time: '2 hours ago' },
    { id: 2, type: 'pending', title: 'Gas Leak Reported...', time: '30 minutes ago' },
    { id: 3, type: 'published', title: 'Scheduled Power Outage...', time: '5 hours ago' },
  ]

  const sourceHealth = [
    { name: 'City Water Department', status: 'active', articles: 12 },
    { name: 'Electric Utility Company', status: 'active', articles: 8 },
    { name: 'Department of Transportation', status: 'active', articles: 15 },
    { name: 'Police Department', status: 'inactive', articles: 3 },
  ]

  return (
    <div className="flex min-h-screen bg-muted/30">
      <AdminSidebar />
      
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Dashboard" />
        
        <main className="flex-1 p-6 overflow-auto">
          {/* Stats */}
          <div className="mb-6">
            <AdminStats />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* AI Journalist Status */}
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Bot className="w-5 h-5 text-accent" />
                    <h3 className="font-semibold text-foreground">AI Journalist Status</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                    <span className="text-sm text-success font-medium">Active</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Sources Monitored</p>
                    <p className="text-lg font-bold text-foreground">24</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Articles Generated Today</p>
                    <p className="text-lg font-bold text-foreground">7</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Avg. Confidence</p>
                    <p className="text-lg font-bold text-accent">92%</p>
                  </div>
                </div>
              </div>

              {/* Pending Review Table */}
              <AdminTable />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Recent Activity</h3>
                </div>
                <div className="space-y-3">
                  {recentActivity.map((item) => (
                    <div key={item.id} className="flex items-start gap-3">
                      <div className={`mt-1 w-2 h-2 rounded-full ${
                        item.type === 'published' ? 'bg-success' : 'bg-warning'
                      }`} />
                      <div>
                        <p className="text-sm text-foreground line-clamp-1">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Source Health */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-semibold text-foreground mb-4">Source Health</h3>
                <div className="space-y-3">
                  {sourceHealth.map((source) => (
                    <div key={source.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          source.status === 'active' ? 'bg-success' : 'bg-muted-foreground'
                        }`} />
                        <span className="text-sm text-foreground">{source.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{source.articles} articles</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full px-3 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                    Create Manual Article
                  </button>
                  <button className="w-full px-3 py-2 text-sm font-medium bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors">
                    Manage Sources
                  </button>
                  <button className="w-full px-3 py-2 text-sm font-medium bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors">
                    AI Settings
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
