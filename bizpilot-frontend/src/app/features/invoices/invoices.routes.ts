import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { invoicesPageConfig } from './pages/invoices-list/invoices-page.config';

export const invoicesRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: invoicesPageConfig } }
];
