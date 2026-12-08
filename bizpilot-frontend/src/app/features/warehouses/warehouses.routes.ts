import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { warehousesPageConfig } from './pages/warehouses-list/warehouses-page.config';

export const warehousesRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: warehousesPageConfig } }
];
