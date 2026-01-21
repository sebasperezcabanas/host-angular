import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'users',
    loadComponent: () => import('./pages/users/users-list').then(m => m.UsersListComponent),
  },
  {
    path: 'create',
    loadComponent: () => import('./pages/users/users-create').then(m => m.UsersCreateComponent),
  },
  {
    path: '',
    redirectTo: '/users',
    pathMatch: 'full',
  },
];
