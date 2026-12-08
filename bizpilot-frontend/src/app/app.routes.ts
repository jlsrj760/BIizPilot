import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.routes').then((module) => module.authRoutes)
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes').then((module) => module.dashboardRoutes)
      },
      {
        path: 'products',
        loadChildren: () =>
          import('./features/products/products.routes').then((module) => module.productsRoutes)
      },
      {
        path: 'inventory',
        loadChildren: () =>
          import('./features/inventory/inventory.routes').then((module) => module.inventoryRoutes)
      },
      {
        path: 'customers',
        loadChildren: () =>
          import('./features/customers/customers.routes').then((module) => module.customersRoutes)
      },
      {
        path: 'suppliers',
        loadChildren: () =>
          import('./features/suppliers/suppliers.routes').then((module) => module.suppliersRoutes)
      },
      {
        path: 'sales',
        loadChildren: () =>
          import('./features/sales/sales.routes').then((module) => module.salesRoutes)
      },
      {
        path: 'purchases',
        loadChildren: () =>
          import('./features/purchases/purchases.routes').then((module) => module.purchasesRoutes)
      },
      {
        path: 'invoices',
        loadChildren: () =>
          import('./features/invoices/invoices.routes').then((module) => module.invoicesRoutes)
      },
      {
        path: 'warehouses',
        loadChildren: () =>
          import('./features/warehouses/warehouses.routes').then((module) => module.warehousesRoutes)
      },
      {
        path: 'reports',
        loadChildren: () =>
          import('./features/reports/reports.routes').then((module) => module.reportsRoutes)
      },
      {
        path: 'users',
        loadChildren: () =>
          import('./features/users/users.routes').then((module) => module.usersRoutes)
      },
      {
        path: 'notifications',
        loadChildren: () =>
          import('./features/notifications/notifications.routes').then((module) => module.notificationsRoutes)
      },
      {
        path: 'settings',
        loadChildren: () =>
          import('./features/settings/settings.routes').then((module) => module.settingsRoutes)
      },
      { path: '**', redirectTo: 'dashboard' }
    ]
  }
];
