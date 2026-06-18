import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import BreakingTicker from '../components/BreakingTicker'
import HeroSection from '../components/HeroSection'
import NewsCard from '../components/NewsCard'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'
import { mockNewsArticles, getBreakingArticles } from '../data/news-data'

export default function HomePage() {
  const [searchParams] = useSearchParams()
  const categoryFilter = searchParams.get('category')
  const districtFilter = searchParams.get('district')
  const breakingFilter = searchParams.get('breaking')

  let filteredArticles = mockNewsArticles

  if (categoryFilter) {
    filteredArticles = filteredArticles.filter(a => a.category === categoryFilter)
  }

  if (districtFilter && districtFilter !== 'All Districts') {
    filteredArticles = filteredArticles.filter(a => a.district === districtFilter)
  }

  if (breakingFilter === 'true') {
    filteredArticles = getBreakingArticles()
  }

  const hasFilters = categoryFilter || districtFilter || breakingFilter
  const displayArticles = hasFilters ? filteredArticles : filteredArticles.slice(2)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <BreakingTicker />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section - only show when no filters */}
        {!hasFilters && <HeroSection />}

        {/* Filter Header */}
        {hasFilters && (
          <div className="mb-6">
            <h1 className="font-serif text-2xl font-bold text-foreground mb-2">
              {breakingFilter ? 'Breaking News' : categoryFilter ? `${categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1).replace('-', ' ')} News` : districtFilter ? `News from ${districtFilter}` : 'All News'}
            </h1>
            <p className="text-muted-foreground">
              {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
            </p>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* News Grid */}
          <div className="lg:col-span-2">
            {!hasFilters && (
              <h2 className="font-serif text-xl font-bold text-foreground mb-4">Latest News</h2>
            )}
            
            {displayArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {displayArticles.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-muted/50 rounded-xl">
                <p className="text-muted-foreground">No articles found matching your criteria.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
