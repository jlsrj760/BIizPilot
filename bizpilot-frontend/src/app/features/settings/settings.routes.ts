import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { settingsPageConfig } from './pages/settings-list/settings-page.config';

export const settingsRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: settingsPageConfig } }
];
