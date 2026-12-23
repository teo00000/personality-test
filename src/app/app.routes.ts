import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Result } from './pages/result/result';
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
    path: 'mentor',
    loadComponent: () => import('./pages/mentor/mentor').then((m) => m.Mentor),
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | Personality Test',
    loadComponent: () =>
      import('./pages/privacy-policy/privacy-policy').then((m) => m.PrivacyPolicy),
  },
  {
    path: 'terms-and-conditions',
    title: 'Terms and Conditions | Personality Test',
    loadComponent: () =>
      import('./pages/terms-and-conditions/terms-and-conditions').then((m) => m.TermsAndConditions),
  },
  {
    path: 'programs',
    title: 'პროგრამები | Programs',
    loadComponent: () => 
      import('./pages/programs/programs').then((m) => m.Programs),
  },
  {
    path: 'result',
    component: Result
  }
];
