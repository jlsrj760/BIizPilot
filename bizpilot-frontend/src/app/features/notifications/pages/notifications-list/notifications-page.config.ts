import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const notificationsPageConfig: ModulePageConfig = {
  title: 'Notifications',
  description: 'Review alerts for inventory, payments, and business activity.',
  icon: 'notifications',
  searchPlaceholder: 'Search alerts or related records...',
  actionLabel: 'Mark all read',
  actionMode: 'mark-read',
  filters: ['All', 'Unread', 'Inventory', 'Payments', 'Orders'],
  metrics: [
    { label: 'Unread alerts', value: '8', change: 'Needs your attention', tone: 'warning' },
    { label: 'Inventory alerts', value: '3', change: 'Low stock items', tone: 'negative' },
    { label: 'Payment reminders', value: '2', change: 'Due this week' },
    { label: 'Order updates', value: '3', change: 'Since your last visit' }
  ],
  columns: [
    { key: 'alert', label: 'Notification' }, { key: 'category', label: 'Category' },
    { key: 'relatedTo', label: 'Related to' }, { key: 'received', label: 'Received' },
    { key: 'owner', label: 'Assigned to' }, { key: 'status', label: 'Status' }
  ],
  rows: [
    { alert: 'Professional Printer is below reorder level', category: 'Inventory', relatedTo: 'SKU-PR-2048', received: '10 min ago', owner: 'Jostan Lobo', status: 'Unread' },
    { alert: 'Invoice INV-2026-0940 is overdue', category: 'Payments', relatedTo: 'Evergreen Markets', received: '1 hour ago', owner: 'Maya Chen', status: 'Unread' },
    { alert: 'Purchase order PO-2026-0428 is ready to receive', category: 'Orders', relatedTo: 'GlobalTech Distribution', received: '3 hours ago', owner: 'Jordan Lee', status: 'Unread' },
    { alert: 'Stock transfer completed successfully', category: 'Inventory', relatedTo: 'WH-NOR-02 → WH-CEN-01', received: 'Yesterday', owner: 'Taylor Kim', status: 'Read' },
    { alert: 'New customer account requires review', category: 'Customers', relatedTo: 'Brightline Supplies', received: 'Yesterday', owner: 'Jostan Lobo', status: 'Read' }
  ]
};
