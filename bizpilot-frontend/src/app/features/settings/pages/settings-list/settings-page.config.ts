import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const settingsPageConfig: ModulePageConfig = {
  title: 'Settings',
  description: 'Manage company preferences and workspace configuration.',
  icon: 'settings',
  searchPlaceholder: 'Search settings...',
  actionLabel: 'Manage settings',
  actionMode: 'none',
  filters: ['All', 'Company', 'Preferences', 'Security'],
  metrics: [
    { label: 'Company profile', value: 'Complete', change: 'Last updated Dec 01, 2026' },
    { label: 'Default currency', value: 'USD ($)', change: 'Company-wide preference' },
    { label: 'Time zone', value: 'Pacific Time', change: 'America/Los_Angeles' },
    { label: 'Security status', value: 'Protected', change: 'Multi-factor enabled' }
  ],
  columns: [
    { key: 'setting', label: 'Setting' }, { key: 'category', label: 'Category' },
    { key: 'currentValue', label: 'Current value' }, { key: 'updated', label: 'Last updated' },
    { key: 'updatedBy', label: 'Updated by' }, { key: 'status', label: 'Status' }
  ],
  rows: [
    { setting: 'Company display name', category: 'Company', currentValue: 'Meridian Enterprise', updated: 'Dec 01, 2026', updatedBy: 'Jostan Lobo', status: 'Active' },
    { setting: 'Default currency', category: 'Preferences', currentValue: 'USD ($)', updated: 'Nov 28, 2026', updatedBy: 'Jostan Lobo', status: 'Active' },
    { setting: 'Invoice payment terms', category: 'Finance', currentValue: 'Net 30', updated: 'Nov 20, 2026', updatedBy: 'Maya Chen', status: 'Active' },
    { setting: 'Multi-factor authentication', category: 'Security', currentValue: 'Required for admins', updated: 'Oct 14, 2026', updatedBy: 'Jostan Lobo', status: 'Active' },
    { setting: 'Low stock notifications', category: 'Notifications', currentValue: 'Enabled', updated: 'Sep 30, 2026', updatedBy: 'Jordan Lee', status: 'Active' }
  ]
};
