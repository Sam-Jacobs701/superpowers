// RBAC Service - Placeholder for role-based access control
// This will be expanded to integrate with your auth provider

export interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
  permissions: string[];
}

// Mock user for development
const mockUser: User = {
  id: '1',
  name: 'Dev User',
  email: 'dev@credigy.com',
  roles: ['admin'],
  permissions: ['*'],
};

export const rbacService = {
  getCurrentUser: (): User => mockUser,

  hasPermission: (permission: string): boolean => {
    const user = mockUser;
    if (user.permissions.includes('*')) return true;
    return user.permissions.includes(permission);
  },

  hasRole: (role: string): boolean => {
    return mockUser.roles.includes(role);
  },

  canAccessApp: (_appId: string, requiredPermissions?: string[]): boolean => {
    if (!requiredPermissions || requiredPermissions.length === 0) return true;
    return requiredPermissions.every(p => rbacService.hasPermission(p));
  },
};
