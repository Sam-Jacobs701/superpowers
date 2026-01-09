import './PortfolioViewer.css';

export function PortfolioViewer() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Portfolio Viewer</h1>
        <p className="app-description">View and analyze consumer asset portfolios</p>
      </header>

      <div className="app-content">
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Portfolios</span>
            <span className="stat-value">142</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Total Assets</span>
            <span className="stat-value">$2.4B</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Active Accounts</span>
            <span className="stat-value">1.2M</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Avg. Yield</span>
            <span className="stat-value">12.4%</span>
          </div>
        </div>

        <div className="placeholder-section">
          <p>Portfolio list and details will be displayed here.</p>
        </div>
      </div>
    </div>
  );
}
