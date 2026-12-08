import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { notificationsPageConfig } from './pages/notifications-list/notifications-page.config';

export const notificationsRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: notificationsPageConfig } }
];
