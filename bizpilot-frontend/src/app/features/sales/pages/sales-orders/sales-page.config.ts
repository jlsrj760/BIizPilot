import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const salesPageConfig: ModulePageConfig = {
  title: 'Sales & Orders',
  description: 'Track customer orders from confirmation through fulfillment.',
  icon: 'sales',
  searchPlaceholder: 'Search by order, customer, or date...',
  actionLabel: 'Create order',
  filters: ['All', 'Processing', 'Pending', 'Completed', 'Cancelled'],
  metrics: [
    { label: 'Sales this month', value: '$284,460', change: '+12.5% vs last month' },
    { label: 'Total orders', value: '1,248', change: '+8.2% vs last month' },
    { label: 'Awaiting fulfillment', value: '36', change: 'Needs processing', tone: 'warning' },
    { label: 'Average order value', value: '$228.10', change: '+3.1% vs last month' }
  ],
  columns: [
    { key: 'order', label: 'Order' }, { key: 'customer', label: 'Customer' },
    { key: 'date', label: 'Order date' }, { key: 'items', label: 'Items' },
    { key: 'total', label: 'Total' }, { key: 'status', label: 'Status' }
  ],
  rows: [
    { order: 'SO-2024-1082', customer: 'Acme Retail Group', date: 'Dec 08, 2026', items: 8, total: '$4,820.00', status: 'Processing' },
    { order: 'SO-2024-1081', customer: 'Northstar Office Co.', date: 'Dec 08, 2026', items: 3, total: '$1,240.00', status: 'Pending' },
    { order: 'SO-2024-1080', customer: 'Evergreen Markets', date: 'Dec 07, 2026', items: 12, total: '$8,640.00', status: 'Completed' },
    { order: 'SO-2024-1079', customer: 'Brightline Supplies', date: 'Dec 07, 2026', items: 4, total: '$975.00', status: 'Processing' },
    { order: 'SO-2024-1078', customer: 'Cedar & Stone', date: 'Dec 06, 2026', items: 2, total: '$380.00', status: 'Cancelled' }
  ]
};
