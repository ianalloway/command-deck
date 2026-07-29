import { useState, useEffect } from 'react'

const products = [
  { name: 'AI Advantage Sports', url: 'https://aiadvantagesports.com', status: 'unknown' },
  { name: 'Mutant Intelligence', url: 'https://mutantintelligence.com', status: 'unknown' },
  { name: 'ianalloway.xyz', url: 'https://ianalloway.xyz', status: 'unknown' },
]

const jobPipeline = [
  { company: 'Connie Health', role: 'ML Engineer', status: 'applied', date: '2026-02-25' },
  { company: 'HelloData/Grace Hill', role: 'Principal ML Engineer', status: 'applied', date: '2026-02-25' },
]

const blogMetrics = {
  subscribers: 47,
  postsThisMonth: 2,
  topPost: 'Building a Sports Betting Model',
  engagement: '12% increase'
}

function StatusCard({ title, children, accent = 'green' }) {
  const borderColors = {
    green: 'border-l-green-500',
    yellow: 'border-l-yellow-500', 
    red: 'border-l-red-500',
    blue: 'border-l-blue-500'
  }
  
  return (
    <div className={`bg-[#111] border border-[#262626] border-l-4 ${borderColors[accent]} p-4 rounded`}>
      <h3 className="text-[#a3a3a3] text-xs uppercase tracking-wider mb-3">{title}</h3>
      {children}
    </div>
  )
}

function ProductStatus({ product, onStatusChange }) {
  const [status, setStatus] = useState('checking')
  
  useEffect(() => {
    fetch(product.url, { mode: 'no-cors' })
      .then(() => 'online')
      .catch(() => 'offline')
      .then((result) => {
        setStatus(result)
        onStatusChange?.(product.name, result)
      })
  }, [product.url, product.name, onStatusChange])
  
  const statusColors = {
    checking: 'text-yellow-500',
    online: 'text-green-500',
    offline: 'text-red-500',
    unknown: 'text-gray-500'
  }
  
  const statusText = {
    checking: '● CHECKING',
    online: '● ONLINE',
    offline: '● OFFLINE',
    unknown: '○ UNKNOWN'
  }
  
  return (
    <div className="flex justify-between items-center py-2 border-b border-[#262626]">
      <span className="text-sm">{product.name}</span>
      <span className={`text-xs font-mono ${statusColors[status]}`}>
        {statusText[status]}
      </span>
    </div>
  )
}

function App() {
  const [time, setTime] = useState(new Date())
  const [activeTab, setActiveTab] = useState('overview')
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    })
  }
  
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6 scanline">
      {/* Header */}
      <header className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-green-500 glow font-mono">
            ⚡ COMMAND DECK
          </h1>
          <p className="text-[#525252] text-sm mt-1">Deathconbot Mission Control</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-mono text-green-400 glow">
            {formatTime(time)}
          </div>
          <div className="text-[#525252] text-sm">{formatDate(time)}</div>
        </div>
      </header>
      
      {/* Nav */}
      <nav className="flex gap-4 mb-6 border-b border-[#262626] pb-4">
        {['overview', 'products', 'jobs', 'blog', 'antfarm'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-mono uppercase tracking-wider transition-colors ${
              activeTab === tab 
                ? 'text-green-500 border border-green-500 bg-green-500/10' 
                : 'text-[#525252] hover:text-[#a3a3a3]'
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>
      
      {/* Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Products Status */}
        <StatusCard title="PRODUCT HEALTH" accent="green">
          {products.map(p => (
            <ProductStatus key={p.name} product={p} />
          ))}
        </StatusCard>
        
        {/* Job Pipeline */}
        <StatusCard title="JOB PIPELINE" accent="blue">
          <div className="space-y-2">
            {jobPipeline.map((job, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span>{job.company}</span>
                <span className="text-yellow-500">{job.status}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-[#262626] text-xs text-[#525252]">
            2 applications pending
          </div>
        </StatusCard>
        
        {/* Blog Metrics */}
        <StatusCard title="BLOG METRICS" accent="blue">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#525252]">Subscribers</span>
              <span className="text-green-400">{blogMetrics.subscribers}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Posts this month</span>
              <span>{blogMetrics.postsThisMonth}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Engagement</span>
              <span className="text-green-400">{blogMetrics.engagement}</span>
            </div>
          </div>
        </StatusCard>
        
        {/* Antfarm Status */}
        <StatusCard title="ANTFARM" accent="yellow">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#525252]">Dashboard</span>
              <span className="text-green-400">● ONLINE</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#525252]">Workflows</span>
              <span>3 active</span>
            </div>
            <div className="mt-3 pt-3 border-t border-[#262626]">
              <div className="text-xs text-[#525252] mb-2">AVAILABLE</div>
              <div className="text-xs text-[#a3a3a3]">• feature-dev</div>
              <div className="text-xs text-[#a3a3a3]">• bug-fix</div>
              <div className="text-xs text-[#a3a3a3]">• security-audit</div>
            </div>
          </div>
        </StatusCard>
      </div>
      
      {/* Quick Actions */}
      <div className="mt-6 p-4 bg-[#111] border border-[#262626] rounded">
        <h3 className="text-[#a3a3a3] text-xs uppercase tracking-wider mb-3">QUICK ACTIONS</h3>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-[#1a1a1a] border border-[#262626] text-sm hover:border-green-500 transition-colors">
            → Run feature-dev
          </button>
          <button className="px-4 py-2 bg-[#1a1a1a] border border-[#262626] text-sm hover:border-green-500 transition-colors">
            → Check sites
          </button>
          <button className="px-4 py-2 bg-[#1a1a1a] border border-[#262626] text-sm hover:border-green-500 transition-colors">
            → Refresh jobs
          </button>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="mt-8 text-center text-[#525252] text-xs">
        <span className="text-green-500">●</span> Systems operational · {new Date().toISOString().split('T')[0]}
      </footer>
    </div>
  )
}

export default App
