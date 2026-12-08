import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const reportsPageConfig: ModulePageConfig = {
  title: 'Reports & Analytics',
  description: 'Review business performance and operational summaries.',
  icon: 'reports',
  searchPlaceholder: 'Search reports by name or category...',
  actionLabel: 'Export report',
  actionMode: 'export',
  filters: ['All', 'Sales', 'Finance', 'Inventory', 'Customers'],
  metrics: [
    { label: 'Revenue this month', value: '$284,460', change: '+12.5% vs last month' },
    { label: 'Gross profit', value: '$86,240', change: '30.3% margin' },
    { label: 'Inventory value', value: '$96,820', change: 'Across 10 warehouses' },
    { label: 'Active customers', value: '1,842', change: '+8.4% vs last month' }
  ],
  columns: [
    { key: 'report', label: 'Report' }, { key: 'category', label: 'Category' },
    { key: 'period', label: 'Period' }, { key: 'updated', label: 'Last updated' },
    { key: 'owner', label: 'Created by' }, { key: 'status', label: 'Status' }
  ],
  rows: [
    { report: 'Monthly Revenue Summary', category: 'Finance', period: 'Dec 2026', updated: 'Today, 9:42 AM', owner: 'Jostan Lobo', status: 'Completed' },
    { report: 'Sales by Product', category: 'Sales', period: 'Q4 2026', updated: 'Today, 8:16 AM', owner: 'Jostan Lobo', status: 'Completed' },
    { report: 'Inventory Valuation', category: 'Inventory', period: 'Dec 2026', updated: 'Yesterday', owner: 'Maya Chen', status: 'Completed' },
    { report: 'Customer Purchase Analysis', category: 'Customers', period: 'Q4 2026', updated: 'Dec 06, 2026', owner: 'Jostan Lobo', status: 'Processing' },
    { report: 'Expense & Profit Overview', category: 'Finance', period: 'Nov 2026', updated: 'Dec 02, 2026', owner: 'Jordan Lee', status: 'Completed' }
  ]
};
