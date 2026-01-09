import type { ComponentType } from 'react';

export interface AppDefinition {
  id: string;
  name: string;
  description: string;
  icon?: string;
  category: string;
  component: ComponentType;
  permissions?: string[];
}

export interface AppCategory {
  id: string;
  name: string;
  icon?: string;
  apps: AppDefinition[];
}
