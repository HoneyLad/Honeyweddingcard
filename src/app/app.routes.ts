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
    path: 'raj',
    loadComponent: () =>
      import('./pages/raj/raj-page.component').then((m) => m.RajPageComponent),
    title: 'Raj & Honey — Shubh Vivah Invitation',
  },
  {
    path: 'raj-v1',
    loadComponent: () =>
      import('./pages/raj-v1/raj-v1-page.component').then((m) => m.RajV1PageComponent),
    title: 'ચિ. રાજ સંગ ચિ. હની · Editorial Wedding Invitation',
  },
  {
    path: 'raj-v2',
    loadComponent: () =>
      import('./pages/raj-v2/raj-v2-page.component').then((m) => m.RajV2PageComponent),
    title: 'ચિ. રાજ સંગ ચિ. હની · Editorial Wedding Invitation',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
