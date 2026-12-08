import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { salesPageConfig } from './pages/sales-orders/sales-page.config';

export const salesRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: salesPageConfig } }
];
