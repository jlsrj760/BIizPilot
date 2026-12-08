import { Routes } from '@angular/router';
import { ModulePageComponent } from '../../shared/components/module-page/module-page.component';
import { productsPageConfig } from './pages/products-list/products-page.config';

export const productsRoutes: Routes = [
  { path: '', component: ModulePageComponent, data: { config: productsPageConfig } }
];
