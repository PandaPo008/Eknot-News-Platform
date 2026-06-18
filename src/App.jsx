import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import NewsArticlePage from './pages/NewsArticlePage'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminPending from './pages/admin/AdminPending'
import AdminReview from './pages/admin/AdminReview'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/news/:id" element={<NewsArticlePage />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/pending" element={<AdminPending />} />
      <Route path="/admin/review/:id" element={<AdminReview />} />
    </Routes>
  )
}

export default App
