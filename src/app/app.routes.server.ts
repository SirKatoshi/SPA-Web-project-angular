import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { ItemsListComponent } from './items-list/items-list';
import { ItemDetailsComponent } from './item-details/item-details';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'items', pathMatch: 'full' },
      { path: 'items', component: ItemsListComponent },
      { path: 'items/:id', component: ItemDetailsComponent },
    ],
  },
  { path: '**', redirectTo: '' },
];

// если вдруг где-то всё-таки импортят serverRoutes
export const serverRoutes: Routes = routes;
