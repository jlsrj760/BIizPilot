import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const purchasesPageConfig: ModulePageConfig = {
  title: 'Purchases',
  description: 'Manage purchase orders, supplier deliveries, and receiving.',
  icon: 'purchases',
  searchPlaceholder: 'Search purchase orders or suppliers...',
  actionLabel: 'Create purchase order',
  filters: ['All', 'Pending', 'Processing', 'Received', 'Cancelled'],
  metrics: [
    { label: 'Open purchase orders', value: '28', change: '+4 this week' },
    { label: 'Committed spend', value: '$42,180', change: 'Across open orders' },
    { label: 'Awaiting delivery', value: '12', change: 'Due this week', tone: 'warning' },
    { label: 'Received this month', value: '64', change: 'Goods received' }
  ],
  columns: [
    { key: 'purchaseOrder', label: 'Purchase order' }, { key: 'supplier', label: 'Supplier' },
    { key: 'created', label: 'Created' }, { key: 'expected', label: 'Expected date' },
    { key: 'total', label: 'Total' }, { key: 'status', label: 'Status' }
  ],
  rows: [
    { purchaseOrder: 'PO-2026-0428', supplier: 'GlobalTech Distribution', created: 'Dec 08, 2026', expected: 'Dec 14, 2026', total: '$12,840.00', status: 'Processing' },
    { purchaseOrder: 'PO-2026-0427', supplier: 'Pacific Office Goods', created: 'Dec 07, 2026', expected: 'Dec 11, 2026', total: '$3,260.00', status: 'Pending' },
    { purchaseOrder: 'PO-2026-0426', supplier: 'Metro Packaging Ltd.', created: 'Dec 06, 2026', expected: 'Dec 10, 2026', total: '$1,480.00', status: 'Received' },
    { purchaseOrder: 'PO-2026-0425', supplier: 'Summit Components', created: 'Dec 05, 2026', expected: 'Dec 15, 2026', total: '$8,220.00', status: 'Processing' },
    { purchaseOrder: 'PO-2026-0424', supplier: 'Oakline Wholesale', created: 'Dec 04, 2026', expected: 'Dec 09, 2026', total: '$2,120.00', status: 'Cancelled' }
  ]
};
