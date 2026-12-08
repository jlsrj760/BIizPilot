import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { usersPageConfig } from './pages/users-list/users-page.config';

export const usersRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: usersPageConfig } }
];
