import { ModulePageConfig } from '../../../../shared/components/module-page/module-page.model';

export const warehousesPageConfig: ModulePageConfig = {
  title: 'Warehouses',
  description: 'Manage locations, stock capacity, and operational status.',
  icon: 'warehouses',
  searchPlaceholder: 'Search warehouses or locations...',
  actionLabel: 'Add warehouse',
  filters: ['All', 'Active', 'Maintenance', 'Inactive'],
  metrics: [
    { label: 'Total locations', value: '12', change: 'Across 4 regions' },
    { label: 'Active warehouses', value: '10', change: '83% of locations' },
    { label: 'Total stock units', value: '24,860', change: 'Across all locations' },
    { label: 'Needs attention', value: '2', change: 'Review capacity', tone: 'warning' }
  ],
  columns: [
    { key: 'warehouse', label: 'Warehouse' }, { key: 'code', label: 'Code' },
    { key: 'location', label: 'Location' }, { key: 'manager', label: 'Manager' },
    { key: 'capacity', label: 'Utilization' }, { key: 'status', label: 'Status' }
  ],
  rows: [
    { warehouse: 'Central Warehouse', code: 'WH-CEN-01', location: 'San Francisco, CA', manager: 'Jordan Lee', capacity: '78%', status: 'Active' },
    { warehouse: 'North Distribution Hub', code: 'WH-NOR-02', location: 'Seattle, WA', manager: 'Taylor Kim', capacity: '64%', status: 'Active' },
    { warehouse: 'West Fulfillment Center', code: 'WH-WST-03', location: 'Portland, OR', manager: 'Casey Morgan', capacity: '92%', status: 'Maintenance' },
    { warehouse: 'East Logistics Center', code: 'WH-EAS-04', location: 'New York, NY', manager: 'Riley Patel', capacity: '58%', status: 'Active' },
    { warehouse: 'South Overflow Storage', code: 'WH-STH-05', location: 'Austin, TX', manager: 'Alex Rivera', capacity: '0%', status: 'Inactive' }
  ]
};
