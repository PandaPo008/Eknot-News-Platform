import { FileText, Clock, Sparkles, TrendingUp } from 'lucide-react'
import { mockNewsArticles, pendingArticles } from '../../data/news-data'
import { cn } from '../../lib/utils'

export default function AdminStats() {
  const totalArticles = mockNewsArticles.length
  const pendingCount = pendingArticles.length
  const aiGeneratedCount = mockNewsArticles.filter(a => a.aiGenerated).length
  const todayCount = mockNewsArticles.filter(a => {
    const date = new Date(a.publishedAt)
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }).length

  const stats = [
    { label: 'Всего статей', value: totalArticles, icon: FileText, color: 'text-primary' },
    { label: 'Ожидают проверки', value: pendingCount, icon: Clock, color: 'text-destructive' },
    { label: 'AI Обработка', value: aiGeneratedCount, icon: Sparkles, color: 'text-foreground' },
    { label: 'За сегодня', value: todayCount, icon: TrendingUp, color: 'text-emerald-500' },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-card border border-border p-4 rounded-sm hover:border-foreground/20 transition-all group"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={cn('p-1.5 bg-muted/50 border border-border rounded-sm', stat.color)}>
              <stat.icon className="w-4 h-4" />
            </div>
          </div>
          
          <div className="flex flex-col">
            <p className="text-3xl font-black font-mono text-foreground tracking-tight">
              {stat.value.toString().padStart(2, '0')}
            </p>
            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mt-1">
              {stat.label}
            </p>
          </div>
          
          {/* Декоративная линия состояния */}
          <div className="w-full h-[1px] bg-border mt-4 group-hover:bg-foreground/20 transition-colors" />
        </div>
      ))}
    </div>
  )
}