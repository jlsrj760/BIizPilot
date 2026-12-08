import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { suppliersPageConfig } from './pages/suppliers-list/suppliers-page.config';

export const suppliersRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: suppliersPageConfig } }
];
