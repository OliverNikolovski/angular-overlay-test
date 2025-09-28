import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./components/test2').then(m => m.Test2)
  },
  {
    path: 'test',
    loadComponent: () => import('./components/test').then(m => m.Test)
  },
  {
    path: 'test3',
    loadComponent: () => import('./components/test3/test3').then(m => m.Test3)
  }
];
