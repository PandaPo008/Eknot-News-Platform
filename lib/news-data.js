// News categories
export const CATEGORIES = [
  { id: 'water', label: 'Water', icon: 'Droplets', color: 'text-blue-500' },
  { id: 'electricity', label: 'Electricity', icon: 'Zap', color: 'text-yellow-500' },
  { id: 'roads', label: 'Roads & Traffic', icon: 'Car', color: 'text-gray-600' },
  { id: 'sanitation', label: 'Sanitation', icon: 'Trash2', color: 'text-green-500' },
  { id: 'public-safety', label: 'Public Safety', icon: 'Shield', color: 'text-red-500' },
  { id: 'environment', label: 'Environment', icon: 'TreePine', color: 'text-emerald-500' },
]

// Districts
export const DISTRICTS = [
  'All Districts',
  'Downtown',
  'North Side',
  'South Side',
  'East District',
  'West District',
  'Industrial Zone',
  'Harbor Area',
]

// Mock news articles
export const mockNewsArticles = [
  {
    id: '1',
    title: 'Major Water Main Break Affects Downtown Area - Repairs Expected to Take 48 Hours',
    excerpt: 'Emergency crews are working around the clock to repair a major water main break that has affected thousands of residents in the downtown core. Bottled water distribution centers have been set up.',
    content: `<p>Emergency crews are working around the clock to repair a major water main break that has affected thousands of residents in the downtown core.</p>
    <p>The break occurred early this morning at approximately 3:45 AM near the intersection of Main Street and Harbor Boulevard. City officials estimate that approximately 15,000 residents are currently without water service.</p>
    <p>Multiple bottled water distribution centers have been established at the following locations:</p>
    <ul>
      <li>Downtown Community Center - 450 Main Street</li>
      <li>Harbor Elementary School - 220 Harbor Boulevard</li>
      <li>Central Fire Station - 100 Civic Drive</li>
    </ul>
    <p>Residents are advised to conserve water usage and avoid non-essential water activities until repairs are complete. Updates will be provided every 4 hours through official city channels.</p>`,
    category: 'water',
    district: 'Downtown',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=500&fit=crop',
    source: 'City Water Department',
    sourceUrl: 'https://water.city.gov',
    isBreaking: true,
    urgencyLevel: 'high',
    aiGenerated: true,
    aiConfidence: 94,
    aiConfidenceBreakdown: {
      accuracy: 96,
      reliability: 92,
      grammar: 98,
    },
    status: 'published',
    views: 12453,
    affectedResidents: 15000,
  },
  {
    id: '2',
    title: 'Scheduled Power Outage for Grid Maintenance - East District',
    excerpt: 'The Electric Utility Company has announced a scheduled power outage for routine grid maintenance in the East District. The outage is planned for Saturday from 6 AM to 2 PM.',
    content: `<p>The Electric Utility Company has announced a scheduled power outage for routine grid maintenance affecting the East District.</p>
    <p>The planned maintenance will take place this Saturday from 6:00 AM to 2:00 PM. All residents and businesses in the affected area are encouraged to plan accordingly.</p>
    <p>Key information:</p>
    <ul>
      <li>Duration: Approximately 8 hours</li>
      <li>Affected areas: East District residential zones A through F</li>
      <li>Estimated households affected: 8,500</li>
    </ul>
    <p>Residents with medical equipment requiring continuous power should contact the utility company&apos;s emergency line to arrange alternative accommodations.</p>`,
    category: 'electricity',
    district: 'East District',
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=500&fit=crop',
    source: 'Electric Utility Company',
    sourceUrl: 'https://electric.city.gov',
    isBreaking: false,
    urgencyLevel: 'medium',
    aiGenerated: true,
    aiConfidence: 97,
    aiConfidenceBreakdown: {
      accuracy: 98,
      reliability: 96,
      grammar: 99,
    },
    status: 'published',
    views: 4521,
    affectedResidents: 8500,
  },
  {
    id: '3',
    title: 'Road Closure Alert: Harbor Bridge Maintenance Begins Monday',
    excerpt: 'The Harbor Bridge will undergo essential structural maintenance starting Monday, requiring partial lane closures for approximately two weeks.',
    content: `<p>The Department of Transportation has announced that the Harbor Bridge will undergo essential structural maintenance beginning Monday.</p>
    <p>The maintenance work will require partial lane closures and is expected to last approximately two weeks. Commuters are advised to plan alternate routes during this period.</p>
    <p>Traffic management plan:</p>
    <ul>
      <li>Westbound traffic: Reduced to single lane</li>
      <li>Eastbound traffic: Normal flow maintained</li>
      <li>Peak hours: Additional traffic control officers deployed</li>
    </ul>
    <p>Real-time traffic updates will be available through the city&apos;s traffic management app.</p>`,
    category: 'roads',
    district: 'Harbor Area',
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&h=500&fit=crop',
    source: 'Department of Transportation',
    sourceUrl: 'https://transport.city.gov',
    isBreaking: false,
    urgencyLevel: 'low',
    aiGenerated: true,
    aiConfidence: 91,
    aiConfidenceBreakdown: {
      accuracy: 89,
      reliability: 93,
      grammar: 95,
    },
    status: 'published',
    views: 8932,
    affectedResidents: 25000,
  },
  {
    id: '4',
    title: 'Emergency Sanitation Services Deployed to Industrial Zone',
    excerpt: 'Following reports of sewage overflow, emergency sanitation crews have been deployed to the Industrial Zone. Residents advised to avoid the area.',
    content: `<p>Emergency sanitation crews have been deployed to the Industrial Zone following reports of sewage overflow near the manufacturing district.</p>
    <p>The overflow was detected early this morning and crews are working to contain and clean the affected areas. Health officials advise residents to avoid the immediate vicinity.</p>
    <p>Safety precautions:</p>
    <ul>
      <li>Avoid direct contact with standing water</li>
      <li>Keep children and pets away from affected areas</li>
      <li>Report any unusual odors to the city hotline</li>
    </ul>`,
    category: 'sanitation',
    district: 'Industrial Zone',
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop',
    source: 'City Sanitation Department',
    sourceUrl: 'https://sanitation.city.gov',
    isBreaking: true,
    urgencyLevel: 'high',
    aiGenerated: true,
    aiConfidence: 88,
    aiConfidenceBreakdown: {
      accuracy: 85,
      reliability: 90,
      grammar: 92,
    },
    status: 'published',
    views: 6234,
    affectedResidents: 3200,
  },
  {
    id: '5',
    title: 'Air Quality Advisory Issued for North Side - Wildfire Smoke',
    excerpt: 'The Environmental Protection Agency has issued an air quality advisory for the North Side due to wildfire smoke drifting from nearby regions.',
    content: `<p>An air quality advisory has been issued for the North Side due to wildfire smoke drifting from fires burning in nearby regions.</p>
    <p>The advisory is in effect until further notice. Sensitive groups including children, elderly, and those with respiratory conditions should limit outdoor activities.</p>
    <p>Recommendations:</p>
    <ul>
      <li>Keep windows and doors closed</li>
      <li>Use air purifiers if available</li>
      <li>Limit outdoor exercise</li>
      <li>Monitor local air quality index updates</li>
    </ul>`,
    category: 'environment',
    district: 'North Side',
    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1488866022504-f2584929ca5f?w=800&h=500&fit=crop',
    source: 'Environmental Protection Agency',
    sourceUrl: 'https://epa.city.gov',
    isBreaking: false,
    urgencyLevel: 'medium',
    aiGenerated: true,
    aiConfidence: 95,
    aiConfidenceBreakdown: {
      accuracy: 94,
      reliability: 96,
      grammar: 97,
    },
    status: 'published',
    views: 11245,
    affectedResidents: 45000,
  },
  {
    id: '6',
    title: 'Public Safety Alert: Increased Patrols in South Side Following Reports',
    excerpt: 'The Police Department has announced increased patrols in the South Side following recent community concerns about safety.',
    content: `<p>The Police Department has announced increased patrols in the South Side following recent community concerns about public safety.</p>
    <p>Additional officers will be deployed during evening and night hours, with a focus on community engagement and visibility.</p>
    <p>Community resources:</p>
    <ul>
      <li>Non-emergency police line: 555-0123</li>
      <li>Community liaison office hours: Mon-Fri 9AM-5PM</li>
      <li>Neighborhood watch sign-up available online</li>
    </ul>`,
    category: 'public-safety',
    district: 'South Side',
    publishedAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=500&fit=crop',
    source: 'Police Department',
    sourceUrl: 'https://police.city.gov',
    isBreaking: false,
    urgencyLevel: 'low',
    aiGenerated: false,
    aiConfidence: null,
    status: 'published',
    views: 3421,
    affectedResidents: 28000,
  },
]

// Pending articles for admin review
export const pendingArticles = [
  {
    id: 'pending-1',
    title: 'Gas Leak Reported Near West District Shopping Center',
    excerpt: 'Fire department responding to reports of a natural gas leak near the West District Shopping Center. Area being evacuated as a precaution.',
    category: 'public-safety',
    district: 'West District',
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    source: 'Fire Department Scanner',
    aiGenerated: true,
    aiConfidence: 82,
    aiConfidenceBreakdown: {
      accuracy: 78,
      reliability: 85,
      grammar: 88,
    },
    status: 'pending',
    priority: 'high',
  },
  {
    id: 'pending-2',
    title: 'New Recycling Program Launches Next Month in All Districts',
    excerpt: 'The city announces expanded recycling program with additional pickup days and new accepted materials starting next month.',
    category: 'sanitation',
    district: 'All Districts',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    source: 'City Press Release',
    aiGenerated: true,
    aiConfidence: 96,
    aiConfidenceBreakdown: {
      accuracy: 97,
      reliability: 95,
      grammar: 98,
    },
    status: 'pending',
    priority: 'low',
  },
  {
    id: 'pending-3',
    title: 'Water Conservation Measures Extended Through Summer',
    excerpt: 'Due to ongoing drought conditions, mandatory water conservation measures have been extended through the end of summer.',
    category: 'water',
    district: 'All Districts',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    source: 'Water Authority',
    aiGenerated: true,
    aiConfidence: 93,
    aiConfidenceBreakdown: {
      accuracy: 92,
      reliability: 94,
      grammar: 96,
    },
    status: 'pending',
    priority: 'medium',
  },
]

// Breaking news for ticker
export const breakingNews = [
  { id: 1, text: 'BREAKING: Major water main break affecting Downtown - 15,000 residents impacted' },
  { id: 2, text: 'ALERT: Emergency sanitation crews deployed to Industrial Zone' },
  { id: 3, text: 'UPDATE: Harbor Bridge maintenance begins Monday - expect delays' },
]

// Helper functions
export function getArticleById(id) {
  return mockNewsArticles.find(article => article.id === id) || 
         pendingArticles.find(article => article.id === id)
}

export function getArticlesByCategory(category) {
  return mockNewsArticles.filter(article => article.category === category)
}

export function getArticlesByDistrict(district) {
  if (district === 'All Districts') return mockNewsArticles
  return mockNewsArticles.filter(article => article.district === district)
}

export function getBreakingArticles() {
  return mockNewsArticles.filter(article => article.isBreaking)
}

export function getRecentArticles(limit = 5) {
  return [...mockNewsArticles]
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, limit)
}

export function getCategoryById(id) {
  return CATEGORIES.find(cat => cat.id === id)
}
