import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { reportsPageConfig } from './pages/reports-list/reports-page.config';

export const reportsRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: reportsPageConfig } }
];
