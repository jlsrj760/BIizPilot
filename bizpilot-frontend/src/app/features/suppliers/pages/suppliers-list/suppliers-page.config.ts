import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const suppliersPageConfig: ModulePageConfig = {
  title: 'Suppliers',
  description: 'Manage supplier details, terms, and purchasing history.',
  icon: 'suppliers',
  searchPlaceholder: 'Search suppliers by company or contact...',
  actionLabel: 'Add supplier',
  filters: ['All', 'Active', 'Pending', 'Inactive'],
  metrics: [
    { label: 'Total suppliers', value: '186', change: '+12 this quarter' },
    { label: 'Active suppliers', value: '154', change: 'Across 8 categories' },
    { label: 'Open purchase orders', value: '28', change: '$42,180 committed' },
    { label: 'Pending review', value: '6', change: 'Awaiting approval', tone: 'warning' }
  ],
  columns: [
    { key: 'company', label: 'Supplier' }, { key: 'contact', label: 'Contact' },
    { key: 'category', label: 'Category' }, { key: 'leadTime', label: 'Lead time' },
    { key: 'openOrders', label: 'Open orders' }, { key: 'status', label: 'Status' }
  ],
  rows: [
    { company: 'GlobalTech Distribution', contact: 'Maya Chen', category: 'Electronics', leadTime: '5 days', openOrders: 4, status: 'Active' },
    { company: 'Pacific Office Goods', contact: 'Daniel Park', category: 'Office supplies', leadTime: '3 days', openOrders: 2, status: 'Active' },
    { company: 'Metro Packaging Ltd.', contact: 'Ava Johnson', category: 'Packaging', leadTime: '7 days', openOrders: 1, status: 'Pending' },
    { company: 'Summit Components', contact: 'Noah Williams', category: 'Hardware', leadTime: '10 days', openOrders: 0, status: 'Active' },
    { company: 'Oakline Wholesale', contact: 'Sofia Martinez', category: 'Furniture', leadTime: '14 days', openOrders: 0, status: 'Inactive' }
  ]
};
