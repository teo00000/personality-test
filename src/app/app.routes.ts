import { Routes } from '@angular/router';
import { TestIntro } from './pages/test-intro/test-intro';
import { Home } from './home/home';
export const routes: Routes = [
  {
    path: '',
    title: 'Personality Test | Personal Development',
    component: Home,
  },
  {
    path: 'test-intro',
    title: 'Start the Test | Personality Test',
    loadComponent: () => import('./pages/test-intro/test-intro').then((m) => m.TestIntro),
  },
  {
    path: 'test',
    title: 'პიროვნული ტესტი | გაიცანი საკუთარი თავი',
    loadComponent: () => import('./pages/test/test').then((m) => m.Test),
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | Personality Test',
    loadComponent: () =>
      import('./pages/privacy-policy/privacy-policy').then((m) => m.PrivacyPolicy),
  },
];
