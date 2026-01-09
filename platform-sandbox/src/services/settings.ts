// Settings Service - Placeholder for user/app settings

export interface AppSettings {
  theme: 'light' | 'dark';
  sidebarCollapsed: boolean;
}

const defaultSettings: AppSettings = {
  theme: 'light',
  sidebarCollapsed: false,
};

let currentSettings: AppSettings = { ...defaultSettings };

export const settingsService = {
  getSettings: (): AppSettings => currentSettings,

  updateSettings: (updates: Partial<AppSettings>): AppSettings => {
    currentSettings = { ...currentSettings, ...updates };
    return currentSettings;
  },

  resetSettings: (): AppSettings => {
    currentSettings = { ...defaultSettings };
    return currentSettings;
  },
};
