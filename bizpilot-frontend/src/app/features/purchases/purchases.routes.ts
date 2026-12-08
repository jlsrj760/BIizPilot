import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { purchasesPageConfig } from './pages/purchase-orders/purchases-page.config';

export const purchasesRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: purchasesPageConfig } }
];
