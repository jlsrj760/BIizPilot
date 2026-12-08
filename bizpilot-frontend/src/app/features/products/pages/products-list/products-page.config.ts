import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const productsPageConfig: ModulePageConfig = {
  title: 'Products',
  description: 'Manage your product catalog, pricing, and categories.',
  icon: 'products',
  searchPlaceholder: 'Search products by name or SKU...',
  actionLabel: 'Add product',
  filters: ['All', 'Active', 'Low stock', 'Inactive'],
  metrics: [
    { label: 'Total products', value: '1,284', change: '+24 this month' },
    { label: 'Active products', value: '1,126', change: '87.7% of catalog' },
    { label: 'Low stock items', value: '18', change: 'Requires attention', tone: 'warning' },
    { label: 'Categories', value: '32', change: 'Across 6 collections' }
  ],
  columns: [
    { key: 'name', label: 'Product' }, { key: 'sku', label: 'SKU' },
    { key: 'category', label: 'Category' }, { key: 'price', label: 'Unit price' },
    { key: 'stock', label: 'Stock' }, { key: 'status', label: 'Status' }
  ],
  rows: [
    { name: 'Professional Printer', sku: 'PR-2048', category: 'Printers', price: '$649.00', stock: 3, status: 'Low stock' },
    { name: 'Laser Scanner', sku: 'LS-1092', category: 'Scanners', price: '$289.00', stock: 8, status: 'Active' },
    { name: 'Payment Terminal', sku: 'PM-8821', category: 'Payments', price: '$179.00', stock: 12, status: 'Active' },
    { name: 'Wireless Router Pro', sku: 'WR-4420', category: 'Networking', price: '$125.00', stock: 46, status: 'Active' },
    { name: 'Thermal Label Roll', sku: 'TL-7002', category: 'Supplies', price: '$18.50', stock: 0, status: 'Inactive' },
    { name: 'Receipt Printer Mini', sku: 'RP-1128', category: 'Printers', price: '$219.00', stock: 6, status: 'Low stock' }
  ]
};
