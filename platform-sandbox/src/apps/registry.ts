import type { AppCategory, AppDefinition } from '../types';
import { PortfolioViewer } from './portfolio-viewer';
import { AssetOnboarding } from './asset-onboarding';
import { PaymentProcessing } from './payment-processing';
import { CollectionsQueue } from './collections-queue';
import { ReportingDashboard } from './reporting-dashboard';

// All available apps in the platform
export const apps: AppDefinition[] = [
  {
    id: 'portfolio-viewer',
    name: 'Portfolio Viewer',
    description: 'View and analyze consumer asset portfolios',
    icon: '📊',
    category: 'portfolio',
    component: PortfolioViewer,
  },
  {
    id: 'asset-onboarding',
    name: 'Asset Onboarding',
    description: 'Onboard new consumer asset portfolios',
    icon: '📥',
    category: 'portfolio',
    component: AssetOnboarding,
  },
  {
    id: 'payment-processing',
    name: 'Payment Processing',
    description: 'Process and reconcile consumer payments',
    icon: '💳',
    category: 'operations',
    component: PaymentProcessing,
  },
  {
    id: 'collections-queue',
    name: 'Collections Queue',
    description: 'Manage collections workflows and queues',
    icon: '📋',
    category: 'operations',
    component: CollectionsQueue,
  },
  {
    id: 'reporting-dashboard',
    name: 'Reporting Dashboard',
    description: 'Generate and view business reports',
    icon: '📈',
    category: 'reporting',
    component: ReportingDashboard,
  },
];

// Category definitions
const categoryDefinitions: Record<string, { name: string; icon: string }> = {
  portfolio: { name: 'Portfolio Management', icon: '💼' },
  operations: { name: 'Operations', icon: '⚙️' },
  reporting: { name: 'Reporting & Analytics', icon: '📊' },
};

// Group apps by category
export function getAppCategories(): AppCategory[] {
  const categoryMap = new Map<string, AppDefinition[]>();

  apps.forEach(app => {
    const existing = categoryMap.get(app.category) || [];
    categoryMap.set(app.category, [...existing, app]);
  });

  return Array.from(categoryMap.entries()).map(([categoryId, categoryApps]) => ({
    id: categoryId,
    name: categoryDefinitions[categoryId]?.name || categoryId,
    icon: categoryDefinitions[categoryId]?.icon,
    apps: categoryApps,
  }));
}

// Get app by ID
export function getAppById(appId: string): AppDefinition | undefined {
  return apps.find(app => app.id === appId);
}
