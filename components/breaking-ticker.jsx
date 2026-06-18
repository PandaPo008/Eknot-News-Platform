'use client'

import { breakingNews } from '@/lib/news-data'

export function BreakingTicker() {
  const duplicatedNews = [...breakingNews, ...breakingNews]

  return (
    <div className="bg-urgent text-white overflow-hidden">
      <div className="flex items-center">
        <div className="flex-shrink-0 bg-white/10 px-4 py-2">
          <span className="font-bold text-sm uppercase tracking-wider urgency-pulse">Breaking</span>
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="animate-ticker flex whitespace-nowrap py-2">
            {duplicatedNews.map((item, index) => (
              <span key={`${item.id}-${index}`} className="mx-8 text-sm">
                {item.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
