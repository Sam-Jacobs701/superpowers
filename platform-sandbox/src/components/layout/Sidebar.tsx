import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import type { AppCategory } from '../../types';
import './Sidebar.css';

interface SidebarProps {
  categories: AppCategory[];
}

export function Sidebar({ categories }: SidebarProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(prev => (prev === categoryId ? null : categoryId));
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-logo">Credigy</h1>
        <span className="sidebar-subtitle">Platform</span>
      </div>

      <nav className="sidebar-nav">
        {categories.map(category => (
          <div key={category.id} className="nav-category">
            <button
              className={`nav-category-header ${expandedCategory === category.id ? 'expanded' : ''}`}
              onClick={() => toggleCategory(category.id)}
            >
              <span className="nav-category-icon">{category.icon || '📁'}</span>
              <span className="nav-category-name">{category.name}</span>
              <span className="nav-category-arrow">
                {expandedCategory === category.id ? '▼' : '▶'}
              </span>
            </button>

            {expandedCategory === category.id && (
              <div className="nav-apps">
                {category.apps.map(app => (
                  <NavLink
                    key={app.id}
                    to={`/app/${app.id}`}
                    className={({ isActive }) =>
                      `nav-app-link ${isActive ? 'active' : ''}`
                    }
                  >
                    <span className="nav-app-icon">{app.icon || '📄'}</span>
                    <span className="nav-app-name">{app.name}</span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <span className="user-avatar">👤</span>
          <span className="user-name">Dev User</span>
        </div>
      </div>
    </aside>
  );
}
