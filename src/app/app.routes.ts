import { Routes } from '@angular/router';
import { ClassicPageComponent } from './pages/classic/classic-page.component';

export const routes: Routes = [
  {
    path: '',
    component: ClassicPageComponent,
    title: 'Honey & Raj',
  },
  {
    path: 'royal',
    loadComponent: () =>
      import('./pages/royal/royal-page.component').then((m) => m.RoyalPageComponent),
    title: 'Honey & Raj — Shubh Lagna Invitation',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
