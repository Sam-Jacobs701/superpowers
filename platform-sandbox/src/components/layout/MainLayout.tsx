import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import type { AppCategory } from '../../types';
import './MainLayout.css';

interface MainLayoutProps {
  categories: AppCategory[];
  children: ReactNode;
}

export function MainLayout({ categories, children }: MainLayoutProps) {
  return (
    <div className="main-layout">
      <Sidebar categories={categories} />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
