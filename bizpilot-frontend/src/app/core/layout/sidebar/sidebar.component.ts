import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AppIconComponent, AppIconName } from '../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-sidebar',
  imports: [AppIconComponent, MatButtonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  @Input() open = false;
  @Output() closeMenu = new EventEmitter<void>();

  protected readonly navigation: Array<{ label: string; icon: AppIconName; route: string }> = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Products', icon: 'products', route: '/products' },
    { label: 'Inventory', icon: 'inventory', route: '/inventory' },
    { label: 'Customers', icon: 'customers', route: '/customers' },
    { label: 'Suppliers', icon: 'suppliers', route: '/suppliers' },
    { label: 'Sales', icon: 'sales', route: '/sales' },
    { label: 'Purchases', icon: 'purchases', route: '/purchases' },
    { label: 'Invoices', icon: 'invoices', route: '/invoices' },
    { label: 'Warehouses', icon: 'warehouses', route: '/warehouses' },
    { label: 'Reports', icon: 'reports', route: '/reports' },
    { label: 'Users', icon: 'users', route: '/users' },
    { label: 'Notifications', icon: 'notifications', route: '/notifications' }
  ];
}
