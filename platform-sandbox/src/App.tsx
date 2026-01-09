import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { MainLayout } from './components/layout';
import { getAppCategories, getAppById } from './apps';
import './App.css';

function AppRoute() {
  const { appId } = useParams<{ appId: string }>();
  const app = appId ? getAppById(appId) : null;

  if (!app) {
    return (
      <div className="app-not-found">
        <h1>App Not Found</h1>
        <p>The requested app "{appId}" does not exist.</p>
      </div>
    );
  }

  const AppComponent = app.component;
  return <AppComponent />;
}

function HomePage() {
  const categories = getAppCategories();
  const totalApps = categories.reduce((sum, cat) => sum + cat.apps.length, 0);

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Welcome to Credigy Platform</h1>
        <p>Select an application from the sidebar to get started</p>
      </header>

      <div className="home-stats">
        <div className="home-stat">
          <span className="home-stat-value">{categories.length}</span>
          <span className="home-stat-label">Categories</span>
        </div>
        <div className="home-stat">
          <span className="home-stat-value">{totalApps}</span>
          <span className="home-stat-label">Applications</span>
        </div>
      </div>

      <div className="home-categories">
        {categories.map(category => (
          <div key={category.id} className="home-category">
            <h2>
              <span>{category.icon}</span> {category.name}
            </h2>
            <ul>
              {category.apps.map(app => (
                <li key={app.id}>
                  <span>{app.icon}</span>
                  <div>
                    <strong>{app.name}</strong>
                    <p>{app.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  const categories = getAppCategories();

  return (
    <BrowserRouter>
      <MainLayout categories={categories}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/app/:appId" element={<AppRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
