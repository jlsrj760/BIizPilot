import { Component, Input } from '@angular/core';

export type AppIconName =
  | 'dashboard'
  | 'products'
  | 'inventory'
  | 'customers'
  | 'suppliers'
  | 'sales'
  | 'purchases'
  | 'invoices'
  | 'reports'
  | 'warehouses'
  | 'users'
  | 'notifications'
  | 'settings'
  | 'search'
  | 'menu'
  | 'plus'
  | 'trend'
  | 'orders'
  | 'stock'
  | 'clock'
  | 'chevron';

@Component({
  selector: 'app-icon',
  templateUrl: './app-icon.component.html',
  styleUrl: './app-icon.component.css'
})
export class AppIconComponent {
  @Input({ required: true }) name!: AppIconName;
}
