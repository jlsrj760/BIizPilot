import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { inventoryPageConfig } from './pages/inventory-overview/inventory-page.config';

export const inventoryRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: inventoryPageConfig } }
];
