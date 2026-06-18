'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  Menu, 
  X, 
  Search, 
  ChevronDown, 
  Droplets, 
  Zap, 
  Car, 
  Trash2, 
  Shield, 
  TreePine,
  Bell,
  User
} from 'lucide-react'
import { CATEGORIES, DISTRICTS } from '@/lib/news-data'
import { cn } from '@/lib/utils'

const categoryIcons = {
  water: Droplets,
  electricity: Zap,
  roads: Car,
  sanitation: Trash2,
  'public-safety': Shield,
  environment: TreePine,
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false)
  const [districtDropdownOpen, setDistrictDropdownOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span className="font-medium">Civic Infrastructure News Platform</span>
            <span className="hidden sm:inline text-primary-foreground/70">|</span>
            <span className="hidden sm:inline text-primary-foreground/70">Serving the community since 2024</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:text-accent transition-colors">
              <Bell className="w-4 h-4" />
            </button>
            <Link href="/admin" className="flex items-center gap-1 hover:text-accent transition-colors">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">E</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-serif font-bold text-xl text-foreground leading-tight">E-KNOT NEWS</h1>
              <p className="text-xs text-muted-foreground -mt-0.5">AI-Powered Civic Updates</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Categories Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setCategoryDropdownOpen(!categoryDropdownOpen)
                  setDistrictDropdownOpen(false)
                }}
                className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Categories
                <ChevronDown className={cn('w-4 h-4 transition-transform', categoryDropdownOpen && 'rotate-180')} />
              </button>
              
              {categoryDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-border py-2">
                  {CATEGORIES.map((category) => {
                    const Icon = categoryIcons[category.id]
                    return (
                      <Link
                        key={category.id}
                        href={`/?category=${category.id}`}
                        onClick={() => setCategoryDropdownOpen(false)}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      >
                        <Icon className={cn('w-4 h-4', category.color)} />
                        {category.label}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Districts Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setDistrictDropdownOpen(!districtDropdownOpen)
                  setCategoryDropdownOpen(false)
                }}
                className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Districts
                <ChevronDown className={cn('w-4 h-4 transition-transform', districtDropdownOpen && 'rotate-180')} />
              </button>
              
              {districtDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-border py-2">
                  {DISTRICTS.map((district) => (
                    <Link
                      key={district}
                      href={`/?district=${encodeURIComponent(district)}`}
                      onClick={() => setDistrictDropdownOpen(false)}
                      className="block w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                    >
                      {district}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/?breaking=true" className="text-sm font-medium text-urgent hover:text-urgent/80 transition-colors">
              Breaking News
            </Link>
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 text-sm border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </form>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-white">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search news..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm border border-border rounded-lg bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </form>

            {/* Mobile Categories */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Categories</p>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((category) => {
                  const Icon = categoryIcons[category.id]
                  return (
                    <Link
                      key={category.id}
                      href={`/?category=${category.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 p-2 text-sm text-foreground hover:bg-muted rounded-lg transition-colors"
                    >
                      <Icon className={cn('w-4 h-4', category.color)} />
                      {category.label}
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Mobile Districts */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Districts</p>
              <div className="flex flex-wrap gap-2">
                {DISTRICTS.map((district) => (
                  <Link
                    key={district}
                    href={`/?district=${encodeURIComponent(district)}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-1 text-sm text-foreground bg-muted hover:bg-muted/80 rounded-full transition-colors"
                  >
                    {district}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
