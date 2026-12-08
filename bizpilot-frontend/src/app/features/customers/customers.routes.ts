import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { customersPageConfig } from './pages/customers-list/customers-page.config';

export const customersRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: customersPageConfig } }
];
