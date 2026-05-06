import { ArrowUpRight, ArrowDownRight, Activity, Database, Server, Zap, RefreshCw, BarChart2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="dashboard-container">
      <header className="header">
        <div className="logo">
          <Zap className="logo-icon" size={28} />
          <span>PromptGateway<span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}> Edge</span></span>
        </div>
        <div className="header-actions">
          <button className="btn">
            <RefreshCw size={16} /> Sync Redis Cache
          </button>
          <button className="btn btn-primary">
            <Activity size={16} /> Live Traffic
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid-stats">
        <div className="card">
          <div className="card-header">
            <span className="card-title"><Database size={16} /> Total Token Consumption</span>
          </div>
          <div className="card-value">12.4M</div>
          <div className="card-trend trend-up">
            <ArrowUpRight size={16} /> <span>+24% this week</span>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title"><Activity size={16} /> Cost Per User</span>
          </div>
          <div className="card-value">$0.0042</div>
          <div className="card-trend trend-down">
            <ArrowDownRight size={16} /> <span>-12% vs last month</span>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title"><Server size={16} /> Cache Hit Rate</span>
          </div>
          <div className="card-value">35.2%</div>
          <div className="card-trend trend-up">
            <ArrowUpRight size={16} /> <span>+5.1% efficiency</span>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title"><RefreshCw size={16} /> Gateway Latency</span>
          </div>
          <div className="card-value">42ms</div>
          <div className="card-trend trend-down">
            <ArrowDownRight size={16} /> <span>-8ms optimization</span>
          </div>
        </div>
      </div>

      {/* Main Charts Area */}
      <div className="grid-charts">
        <div className="card">
          <div className="card-header">
            <span className="card-title"><BarChart2 size={16} /> Request Routing & Fallback Analysis</span>
            <span className="model-badge" style={{background: 'rgba(59, 130, 246, 0.1)', color: '#3B82F6'}}>Live Metrics</span>
          </div>
          <div className="chart-container">
            {/* Dummy Bar Chart */}
            {[45, 60, 35, 80, 50, 90, 75, 40, 65, 85, 55, 70].map((height, i) => (
              <div key={i} className="bar">
                <div className="bar-fill" style={{ height: `${height}%` }}></div>
                {/* Overlay purple for fallback */}
                <div className="bar-fill purple" style={{ height: `${height * 0.15}%` }}></div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--accent-blue)' }}></div>
              Primary (OpenAI)
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--accent-purple)' }}></div>
              Fallback (Anthropic)
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Recent Routing Events</span>
          </div>
          <div className="fallback-list">
            <div className="fallback-item">
              <div className="fallback-info">
                <span className="model-badge openai">GPT-4o</span>
                <span style={{ fontSize: '0.875rem' }}>High-complexity</span>
              </div>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>2s ago</span>
            </div>
            <div className="fallback-item">
              <div className="fallback-info">
                <span className="model-badge anthropic">Claude-3-H</span>
                <span style={{ fontSize: '0.875rem' }}>Cost-optimized</span>
              </div>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>12s ago</span>
            </div>
            <div className="fallback-item">
              <div className="fallback-info">
                <span className="model-badge anthropic">Claude-3-H</span>
                <span style={{ fontSize: '0.875rem' }}>Fallback (Rate Limit)</span>
              </div>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>45s ago</span>
            </div>
            <div className="fallback-item">
              <div className="fallback-info">
                <span className="model-badge openai">GPT-4o</span>
                <span style={{ fontSize: '0.875rem' }}>Cached (Redis)</span>
              </div>
              <span style={{ fontSize: '0.875rem', color: 'var(--accent-green)' }}>0ms</span>
            </div>
            <div className="fallback-item">
              <div className="fallback-info">
                <span className="model-badge openai">GPT-4o</span>
                <span style={{ fontSize: '0.875rem' }}>Cached (Upstash)</span>
              </div>
              <span style={{ fontSize: '0.875rem', color: 'var(--accent-green)' }}>12ms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
