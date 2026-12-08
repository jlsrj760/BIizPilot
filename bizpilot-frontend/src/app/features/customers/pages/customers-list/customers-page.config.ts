import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const customersPageConfig: ModulePageConfig = {
  title: 'Customers',
  description: 'Manage customer profiles, contacts, and account activity.',
  icon: 'customers',
  searchPlaceholder: 'Search customers by name or email...',
  actionLabel: 'Add customer',
  filters: ['All', 'Active', 'Prospect', 'Inactive'],
  metrics: [
    { label: 'Total customers', value: '2,408', change: '+86 this quarter' },
    { label: 'Active accounts', value: '1,842', change: '+8.4% from last month' },
    { label: 'New customers', value: '126', change: 'This month' },
    { label: 'Outstanding balance', value: '$18,650', change: 'Across 42 invoices', tone: 'warning' }
  ],
  columns: [
    { key: 'name', label: 'Customer' }, { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' }, { key: 'orders', label: 'Orders' },
    { key: 'balance', label: 'Balance' }, { key: 'status', label: 'Status' }
  ],
  rows: [
    { name: 'Acme Retail Group', email: 'accounts@acmeretail.com', phone: '+1 (415) 555-0182', orders: 48, balance: '$2,480.00', status: 'Active' },
    { name: 'Northstar Office Co.', email: 'finance@northstar.co', phone: '+1 (212) 555-0144', orders: 32, balance: '$0.00', status: 'Active' },
    { name: 'Brightline Supplies', email: 'hello@brightline.io', phone: '+1 (312) 555-0118', orders: 14, balance: '$1,250.00', status: 'Prospect' },
    { name: 'Evergreen Markets', email: 'ap@evergreen.biz', phone: '+1 (206) 555-0191', orders: 27, balance: '$560.00', status: 'Active' },
    { name: 'Cedar & Stone', email: 'team@cedarstone.com', phone: '+1 (503) 555-0168', orders: 4, balance: '$0.00', status: 'Inactive' }
  ]
};
