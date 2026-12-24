import { Routes } from '@angular/router';
import { ClassicPageComponent } from './pages/classic/classic-page.component';

export const routes: Routes = [
  {
    path: '',
    component: ClassicPageComponent,
    title: 'Honey & Raj',
  },
  {
    path: 'shubh-lagna',
    loadComponent: () =>
      import('./pages/royal/royal-page.component').then((m) => m.RoyalPageComponent),
    title: 'ચિ. હની સંગ ચિ. રાજ · શુભ લગ્ન કંકોત્રી',
  },
  {
    path: 'raj',
    loadComponent: () =>
      import('./pages/raj/raj-page.component').then((m) => m.RajPageComponent),
    title: 'Raj & Honey — Shubh Vivah Invitation',
  },
  {
    path: 'shubh-vivah',
    loadComponent: () =>
      import('./pages/raj-v1/raj-v1-page.component').then((m) => m.RajV1PageComponent),
    title: 'ચિ. રાજ સંગ ચિ. હની · શુભ વિવાહ',
  },
  {
    path: 'raj-v2',
    loadComponent: () =>
      import('./pages/raj-v2/raj-v2-page.component').then((m) => m.RajV2PageComponent),
    title: 'ચિ. રાજ સંગ ચિ. હની · શુભ વિવાહ કંકોત્રી',
  },
  {
    path: 'raj-honey',
    loadComponent: () =>
      import('./pages/raj-honey/raj-honey-page.component').then((m) => m.RajHoneyPageComponent),
    title: 'ચિ. રાજ સંગ ચિ. હની · Peacock Royal Wedding Invitation',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
