import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const usersPageConfig: ModulePageConfig = {
  title: 'Users & Access',
  description: 'Manage team members, roles, and application access.',
  icon: 'users',
  searchPlaceholder: 'Search users by name or email...',
  actionLabel: 'Invite user',
  filters: ['All', 'Active', 'Pending', 'Inactive'],
  metrics: [
    { label: 'Team members', value: '24', change: 'Across 4 roles' },
    { label: 'Active users', value: '21', change: 'Signed in this month' },
    { label: 'Pending invites', value: '2', change: 'Awaiting acceptance', tone: 'warning' },
    { label: 'Administrators', value: '3', change: 'Full access' }
  ],
  columns: [
    { key: 'name', label: 'User' }, { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' }, { key: 'lastActive', label: 'Last active' },
    { key: 'joined', label: 'Joined' }, { key: 'status', label: 'Status' }
  ],
  rows: [
    { name: 'Jostan Lobo', email: 'jostan@meridian.example', role: 'Administrator', lastActive: 'Just now', joined: 'Jan 12, 2025', status: 'Active' },
    { name: 'Maya Chen', email: 'maya@meridian.example', role: 'Finance', lastActive: '12 min ago', joined: 'Mar 08, 2025', status: 'Active' },
    { name: 'Jordan Lee', email: 'jordan@meridian.example', role: 'Operations', lastActive: '1 hour ago', joined: 'Apr 20, 2025', status: 'Active' },
    { name: 'Taylor Kim', email: 'taylor@meridian.example', role: 'Inventory', lastActive: 'Dec 06, 2026', joined: 'Jun 14, 2025', status: 'Pending' },
    { name: 'Casey Morgan', email: 'casey@meridian.example', role: 'Sales', lastActive: 'Nov 24, 2026', joined: 'Aug 02, 2025', status: 'Inactive' }
  ]
};
