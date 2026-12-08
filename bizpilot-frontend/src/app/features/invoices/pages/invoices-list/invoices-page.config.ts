import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const invoicesPageConfig: ModulePageConfig = {
  title: 'Invoices & Payments',
  description: 'Monitor billing, payment progress, and overdue balances.',
  icon: 'invoices',
  searchPlaceholder: 'Search invoice, customer, or due date...',
  actionLabel: 'Create invoice',
  filters: ['All', 'Paid', 'Pending', 'Partial', 'Overdue'],
  metrics: [
    { label: 'Outstanding', value: '$18,650', change: 'Across 42 invoices', tone: 'warning' },
    { label: 'Collected this month', value: '$96,420', change: '+10.2% vs last month' },
    { label: 'Overdue invoices', value: '8', change: '$4,280 past due', tone: 'negative' },
    { label: 'Average time to pay', value: '18 days', change: '2 days faster' }
  ],
  columns: [
    { key: 'invoice', label: 'Invoice' }, { key: 'customer', label: 'Customer' },
    { key: 'issued', label: 'Issued' }, { key: 'due', label: 'Due date' },
    { key: 'amount', label: 'Amount' }, { key: 'status', label: 'Payment status' }
  ],
  rows: [
    { invoice: 'INV-2026-0942', customer: 'Acme Retail Group', issued: 'Dec 01, 2026', due: 'Dec 15, 2026', amount: '$2,480.00', status: 'Pending' },
    { invoice: 'INV-2026-0941', customer: 'Northstar Office Co.', issued: 'Nov 28, 2026', due: 'Dec 12, 2026', amount: '$1,240.00', status: 'Paid' },
    { invoice: 'INV-2026-0940', customer: 'Evergreen Markets', issued: 'Nov 22, 2026', due: 'Dec 06, 2026', amount: '$3,640.00', status: 'Overdue' },
    { invoice: 'INV-2026-0939', customer: 'Brightline Supplies', issued: 'Nov 20, 2026', due: 'Dec 20, 2026', amount: '$975.00', status: 'Partial' },
    { invoice: 'INV-2026-0938', customer: 'Cedar & Stone', issued: 'Nov 18, 2026', due: 'Dec 02, 2026', amount: '$380.00', status: 'Paid' }
  ]
};
