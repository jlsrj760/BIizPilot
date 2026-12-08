import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const inventoryPageConfig: ModulePageConfig = {
  title: 'Inventory',
  description: 'Track stock levels, movements, and replenishment needs.',
  icon: 'inventory',
  searchPlaceholder: 'Search products, SKU, or warehouse...',
  actionLabel: 'Adjust stock',
  filters: ['All', 'In stock', 'Low stock', 'Out of stock'],
  metrics: [
    { label: 'Stock value', value: '$96,820', change: '+6.8% from last month' },
    { label: 'Items in stock', value: '1,092', change: 'Across all locations' },
    { label: 'Low stock', value: '18', change: 'Reorder recommended', tone: 'warning' },
    { label: 'Out of stock', value: '4', change: 'Needs immediate action', tone: 'negative' }
  ],
  columns: [
    { key: 'product', label: 'Product' }, { key: 'sku', label: 'SKU' },
    { key: 'warehouse', label: 'Warehouse' }, { key: 'available', label: 'Available' },
    { key: 'reorderLevel', label: 'Reorder level' }, { key: 'status', label: 'Stock status' }
  ],
  rows: [
    { product: 'Professional Printer', sku: 'PR-2048', warehouse: 'Central Warehouse', available: 3, reorderLevel: 10, status: 'Low stock' },
    { product: 'Laser Scanner', sku: 'LS-1092', warehouse: 'North Hub', available: 8, reorderLevel: 12, status: 'Low stock' },
    { product: 'Payment Terminal', sku: 'PM-8821', warehouse: 'Central Warehouse', available: 42, reorderLevel: 12, status: 'In stock' },
    { product: 'Wireless Router Pro', sku: 'WR-4420', warehouse: 'West Distribution', available: 46, reorderLevel: 15, status: 'In stock' },
    { product: 'Thermal Label Roll', sku: 'TL-7002', warehouse: 'North Hub', available: 0, reorderLevel: 20, status: 'Out of stock' }
  ]
};
