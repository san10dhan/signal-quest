import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'welcome', pathMatch: 'full' },
  { path: 'welcome', loadComponent: () => import('./welcome/welcome').then((m) => m.Welcome) },
  {
    path: 'adventure',
    loadComponent: () =>
      import('./adventures/adventure-list/adventure-list').then((m) => m.AdventureList),
  },
  {
    path: '**',
    redirectTo: 'welcome',
  },
];
